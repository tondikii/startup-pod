import test from 'node:test'
import assert from 'node:assert/strict'
import http from 'node:http'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { promisify } from 'node:util'
import { execFile } from 'node:child_process'
const run = promisify(execFile)
const script = path.resolve('skills/pod-design/scripts/refs.mjs')
const png = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAIAAAADCAIAAAA2iEnWAAAAEElEQVR4nGP4z8AARAwQCgAf7gP9i18U1AAAAABJRU5ErkJggg==', 'base64')
async function setup(t) {
  const page = tags => `<html><head><title>T &amp; T</title>${tags}</head><body>Honorable Mention</body></html>`
  const routes = {
    '/robots.txt': ['text/plain', 'User-agent: other\nDisallow: /\n\nUser-agent: *\nDisallow: /search/?\nDisallow: /*/private$\nDisallow: /shop\nAllow: /shop/open'],
    '/relative': ['text/html', page('<meta content="/a.png?x=1&amp;y=2" property="og:image">')],
    '/none': ['text/html', page('')],
    '/notimage': ['text/html', page('<meta property="og:image" content="/robots.txt">')],
    '/a.png': ['image/png', png],
    '/shop/open': ['text/html', page('<meta property="og:title" content="X - Awwwards SOTD"><meta name="twitter:image" content="open.png">')],
    '/shop/open.png': ['image/png', png],
    '/huge': ['text/html', page('<meta property="og:image" content="/huge.png">')],
    '/huge.png': ['image/png', Buffer.alloc(5.1e6)],
  }
  const hits = []
  const server = http.createServer((q, s) => {
    const name = q.url.split('?')[0]
    hits.push(q.url)
    if (name === '/slow') return
    if (name === '/jump') return s.writeHead(302, { location: '/shop/secret' }).end()
    if (!routes[name]) return s.writeHead(404).end()
    s.writeHead(200, { 'content-type': routes[name][0] }).end(routes[name][1])
  })
  await new Promise(r => server.listen(0, '127.0.0.1', r))
  const out = fs.mkdtempSync(path.join(os.tmpdir(), 'refs-'))
  t.after(() => { server.closeAllConnections(); server.close(); fs.rmSync(out, { recursive: true }) })
  const base = `http://127.0.0.1:${server.address().port}`
  const call = async (paths, flags = ['--allow-local']) => {
    const done = await run(process.execPath, [script, ...flags, '--out', out, ...paths.map(p => p.startsWith('http') ? p : base + p)]).catch(e => e)
    return JSON.parse(done.stdout)
  }
  return { call, hits, base, out }
}
test('saves images, resolves relative links and survives failures beside them', { concurrency: true }, async t => {
  const { call, hits } = await setup(t)
  const [ok, none, bad, gone, search, priv, open, jump, huge] = await call(
    ['/relative', '/none', '/notimage', '/gone', '/search/?q=a', '/x/private', '/shop/open', '/jump', '/huge'])
  assert.equal(ok.ok, true)
  assert.equal(ok.title, 'T & T')
  assert.deepEqual(ok.size, [2, 3])
  assert.equal(ok.award, null, 'an award mentioned in the body is not this page\'s award')
  assert.equal(open.award, 'SOTD')
  assert.deepEqual(fs.readFileSync(ok.file), png)
  assert(hits.includes('/a.png?x=1&y=2'))
  assert.match(none.reason, /no preview image/)
  assert.match(bad.reason, /expected image/)
  assert.match(gone.reason, /HTTP 404/)
  for (const blocked of [search, priv, jump]) assert.match(blocked.reason, /robots/)
  assert(!hits.some(h => /search|private|secret/.test(h)), 'blocked pages must never be requested')
  assert.equal(open.ok, true)
  assert.match(huge.reason, /larger/)
})
test('refuses plain http and private addresses', { concurrency: true }, async t => {
  const { call, base, hits } = await setup(t)
  const [plain, secure] = await call(['/relative', base.replace('http:', 'https:') + '/relative'], [])
  assert.match(plain.reason, /https/)
  assert.match(secure.reason, /private/)
  assert.equal(hits.length, 0)
})
test('times out a silent page', { concurrency: true }, async t => {
  const { call } = await setup(t)
  const [slow, ok] = await call(['/slow', '/relative'], ['--allow-local', '--timeout', '800'])
  assert.match(slow.reason, /timed out/)
  assert.equal(ok.ok, true)
})
