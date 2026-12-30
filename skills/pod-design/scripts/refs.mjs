#!/usr/bin/env node
// Save the preview image of each reference page. Node 20+, no dependencies.
//   node refs.mjs --out <folder> <page-url> [<page-url> ...]
// Prints JSON, one entry per page. Obeys robots.txt and never signs in or works around a block.
import fs from 'node:fs/promises'
import path from 'node:path'
import dns from 'node:dns/promises'
import net from 'node:net'

const PAGE_MAX = 5e6, IMAGE_MAX = 5e6, PARALLEL = 6
const args = process.argv.slice(2)
const local = args.includes('--allow-local') // test servers only
const out = args.includes('--out') ? args[args.indexOf('--out') + 1] : null
const TIMEOUT = Number(args.includes('--timeout') ? args[args.indexOf('--timeout') + 1] : 15000)
const urls = [...new Set(args.filter((a, i) => !a.startsWith('--') && !['--out', '--timeout'].includes(args[i - 1])))]
if (!out || !urls.length) {
  console.error('Usage: node refs.mjs --out <folder> <page-url> [...]')
  process.exit(2)
}
const headers = { 'user-agent': 'Mozilla/5.0 (compatible; reference-preview/1.0)', accept: 'text/html,image/*;q=0.9,*/*;q=0.5' }

const privateV4 = ip => /^(0|10|127)\.|^169\.254\.|^192\.168\.|^172\.(1[6-9]|2\d|3[01])\.|^100\.(6[4-9]|[7-9]\d|1[01]\d|12[0-7])\.|^(22[4-9]|2[3-5]\d)\./.test(ip)
const isPrivate = ip => {
  if (net.isIPv4(ip)) return privateV4(ip)
  const v6 = ip.toLowerCase(), mapped = v6.match(/^::ffff:(\d+\.\d+\.\d+\.\d+)$/)
  return mapped ? privateV4(mapped[1]) : !/^[23]/.test(v6)
}
async function allowed(url) {
  if (local) return
  if (url.protocol !== 'https:') throw Error('only https pages are fetched')
  const host = url.hostname.replace(/^\[|\]$/g, '')
  const found = net.isIP(host) ? [{ address: host }] : await dns.lookup(host, { all: true })
  if (found.some(a => isPrivate(a.address))) throw Error('private address refused')
}
async function get(href, max, type) {
  let url = new URL(href)
  const signal = AbortSignal.timeout(TIMEOUT)
  for (let hop = 0; hop < 6; hop++) {
    await allowed(url)
    if (type) await robots(url)
    const res = await fetch(url, { headers, signal, redirect: 'manual' })
    if (res.status >= 300 && res.status < 400 && res.headers.get('location')) {
      await res.body?.cancel()
      url = new URL(res.headers.get('location'), url)
      continue
    }
    const kind = (res.headers.get('content-type') || '').split(';')[0].trim()
    if (res.status !== 200) { await res.body?.cancel(); throw Object.assign(Error('HTTP ' + res.status), { status: res.status }) }
    if (type && !kind.startsWith(type)) { await res.body?.cancel(); throw Error(`expected ${type}, got ${kind || 'nothing'}`) }
    const parts = []
    let size = 0
    for await (const part of res.body) {
      size += part.length
      if (size > max) throw Error('larger than ' + max / 1e6 + ' MB')
      parts.push(part)
    }
    return { url, kind, body: Buffer.concat(parts) }
  }
  throw Error('too many redirects')
}
const rules = new Map()
async function robots(url) {
  if (!rules.has(url.origin)) rules.set(url.origin, get(url.origin + '/robots.txt', 1e6).then(r => parse(r.body.toString()), e => {
    if (e.status >= 400 && e.status < 500) return []
    throw Error('robots.txt unavailable: ' + e.message)
  }))
  const target = url.pathname + url.search
  const hit = (await rules.get(url.origin)).filter(r => r.match.test(target)).sort((a, b) => b.length - a.length || b.allow - a.allow)[0]
  if (hit && !hit.allow) throw Error('robots.txt disallows this page')
}
function parse(text) {
  const found = []
  let agents = [], open = false
  for (const line of text.split(/\r?\n/)) {
    const m = line.replace(/#.*/, '').match(/^\s*(user-agent|allow|disallow)\s*:\s*(.*?)\s*$/i)
    if (!m) continue
    const key = m[1].toLowerCase()
    if (key === 'user-agent') { if (!open) agents = []; agents.push(m[2]); open = true; continue }
    open = false
    if (!agents.includes('*') || !m[2]) continue
    const source = m[2].replace(/[.+?^{}()|[\]\\]/g, '\\$&').replaceAll('*', '.*').replace(/\$(?!$)/g, '\\$')
    found.push({ allow: key === 'allow', length: m[2].length, match: new RegExp('^' + source) })
  }
  return found
}
const decode = s => s.replace(/&(amp|quot|#0?39|lt|gt);/g, (_, e) => ({ amp: '&', quot: '"', lt: '<', gt: '>' })[e] || "'").trim()
function meta(html, ...names) {
  for (const name of names) for (const [tag] of html.matchAll(/<meta\b[^>]*>/gi)) {
    const attr = Object.fromEntries([...tag.matchAll(/([\w:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)')/g)].map(m => [m[1].toLowerCase(), m[2] ?? m[3]]))
    if ((attr.property || attr.name || '').toLowerCase() === name && attr.content) return decode(attr.content)
  }
}
function dimensions(b) {
  if (b.length > 24 && b.readUInt32BE(0) === 0x89504e47) return [b.readUInt32BE(16), b.readUInt32BE(20)]
  if (b.length > 30 && b.toString('latin1', 0, 4) === 'RIFF' && b.toString('latin1', 8, 12) === 'WEBP') {
    const form = b.toString('latin1', 12, 16)
    if (form === 'VP8X') return [b.readUIntLE(24, 3) + 1, b.readUIntLE(27, 3) + 1]
    if (form === 'VP8 ') return [b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff]
    if (form === 'VP8L') { const n = b.readUInt32LE(21); return [(n & 0x3fff) + 1, ((n >> 14) & 0x3fff) + 1] }
  }
  if (b.length > 4 && b.readUInt16BE(0) === 0xffd8) for (let i = 2; i + 9 < b.length;) {
    if (b[i] !== 0xff) { i++; continue }
    const mark = b[i + 1]
    if (mark >= 0xc0 && mark <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(mark)) return [b.readUInt16BE(i + 7), b.readUInt16BE(i + 5)]
    if (mark === 0xff || mark === 0x01 || (mark >= 0xd0 && mark <= 0xd9)) { i += mark === 0xff ? 1 : 2; continue }
    i += 2 + b.readUInt16BE(i + 2)
  }
  return null
}
const extension = { 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp', 'image/avif': 'avif', 'image/gif': 'gif' }
async function reference(page, index) {
  try {
    const doc = await get(page, PAGE_MAX, 'text/html')
    const html = doc.body.toString()
    const raw = meta(html, 'og:image', 'og:image:url', 'og:image:secure_url', 'twitter:image', 'twitter:image:src')
    const heading = decode(html.match(/<title[^>]*>([^<]*)/i)?.[1] || ''), title = meta(html, 'og:title') || heading
    if (!raw) return { page, ok: false, title, reason: 'no preview image, take a screenshot instead' }
    const image = await get(new URL(raw, doc.url).href, IMAGE_MAX, 'image/')
    const ext = extension[image.kind]
    if (!ext) throw Error('unsupported image type ' + image.kind)
    const slug = (doc.url.hostname + doc.url.pathname).replace(/[^a-z0-9]+/gi, '-').replace(/^-|-$/g, '').slice(0, 60)
    const file = path.resolve(out, `${String(index + 1).padStart(2, '0')}-${slug}.${ext}`)
    await fs.writeFile(file, image.body)
    // Read the award from the page's own title. The body also lists awards of other sites.
    const award = `${title} ${heading}`.match(/Site of the (?:Day|Month|Year)|Honorable Mention|Developer Award|Nominee|\bSOT[DMY]\b/i)?.[0] ?? null
    return { page, ok: true, title, award, image: raw, file, size: dimensions(image.body), bytes: image.body.length }
  } catch (e) {
    const reason = e.name === 'TimeoutError' ? 'timed out' : e.cause?.code || e.message
    return { page, ok: false, reason }
  }
}
await fs.mkdir(out, { recursive: true })
const results = Array(urls.length)
let next = 0
await Promise.all(Array.from({ length: Math.min(PARALLEL, urls.length) }, async () => {
  while (next < urls.length) { const i = next++; results[i] = await reference(urls[i], i) }
}))
const uses = Map.groupBy ? Map.groupBy(results.filter(r => r.ok), r => r.image) : new Map()
for (const r of results) if (r.ok && uses.get(r.image)?.length > 1) r.note = 'same image on several pages, probably a generic site banner'
console.log(JSON.stringify(results, null, 1))
if (!results.some(r => r.ok)) process.exitCode = 1
