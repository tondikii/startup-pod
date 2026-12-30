const assert = require('node:assert/strict')
const { spawn } = require('node:child_process')
const { mkdtempSync, existsSync, readFileSync } = require('node:fs')
const { join, resolve } = require('node:path')
const { pathToFileURL } = require('node:url')
const { setTimeout: delay } = require('node:timers/promises')

const profile = mkdtempSync(join(resolve(process.argv[2]), 'edge-'))
const fixture = pathToFileURL(resolve(__dirname, '../local65/visual/index.html'))
const edge = spawn('C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', [
  '--headless', '--disable-gpu', '--no-first-run', '--disable-background-networking',
  '--disable-sync', '--remote-debugging-port=0', '--user-data-dir=' + profile, fixture.href
], { stdio: 'ignore' })
let socket
let nextId = 0
const pending = new Map()

function call(method, params = {}) {
  const id = ++nextId
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      pending.delete(id)
      reject(Error(method + ' timed out'))
    }, 6000)
    pending.set(id, ({ result, error }) => {
      clearTimeout(timer)
      if (error) reject(Error(JSON.stringify(error)))
      else resolve(result)
    })
    socket.send(JSON.stringify({ id, method, params }))
  })
}

async function evaluate(expression) {
  const response = await call('Runtime.evaluate', { expression, returnByValue: true })
  assert(!response.exceptionDetails, response.exceptionDetails?.text)
  return response.result.value
}

async function tap(selector) {
  const point = await evaluate(`(() => {
    const rect = document.querySelector(${JSON.stringify(selector)}).getBoundingClientRect();
    return { x: rect.x + rect.width / 2, y: rect.y + rect.height / 2 };
  })()`)
  await call('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [point] })
  await call('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] })
}

async function axNode(role, name) {
  const { nodes } = await call('Accessibility.getFullAXTree')
  return nodes.find(node => !node.ignored && node.role.value === role &&
    (typeof name === 'string' ? node.name?.value === name : name.test(node.name?.value || '')))
}

async function run() {
  const endpoint = join(profile, 'DevToolsActivePort')
  for (let attempt = 0; attempt < 100 && !existsSync(endpoint); attempt++) await delay(100)
  const [port] = readFileSync(endpoint, 'utf8').split(/\r?\n/)
  const base = 'http://127.0.0.1:' + port
  const browser = await fetch(base + '/json/version').then(response => response.json())
  const pages = await fetch(base + '/json/list').then(response => response.json())
  const page = pages.find(candidate => candidate.type === 'page')
  assert(page, 'Fixture target missing')
  socket = new WebSocket(page.webSocketDebuggerUrl)
  socket.addEventListener('message', ({ data }) => {
    const event = JSON.parse(data)
    pending.get(event.id)?.(event)
    pending.delete(event.id)
  })
  await new Promise((resolve, reject) => {
    socket.addEventListener('open', resolve, { once: true })
    socket.addEventListener('error', reject, { once: true })
  })
  await call('Emulation.setDeviceMetricsOverride', { width: 320, height: 800, deviceScaleFactor: 1, mobile: true })
  await call('Emulation.setTouchEmulationEnabled', { enabled: true, maxTouchPoints: 1 })
  await call('Accessibility.enable')
  for (let attempt = 0; attempt < 40; attempt++) {
    if (await evaluate('!!document.querySelector("#title-1")')) break
    await delay(100)
  }
  await call('Page.bringToFront')
  assert.equal(await evaluate('innerWidth'), 320)
  console.log(browser.Browser, '320 CSS px')
  await evaluate(`window.tapEvidence = [];
    for (const kind of ['pointerdown', 'touchstart']) {
      addEventListener(kind, event => window.tapEvidence.push({
        kind, target: event.target.closest('button')?.id,
        trusted: event.isTrusted, pointerType: event.pointerType
      }), true);
    }`)
  await tap('#query')
  await call('Input.insertText', { text: 'Secret' })
  const titleName = /^The Secret Garden\b/
  assert(await axNode('heading', 'Reading list'))
  assert(await axNode('searchbox', 'Search titles'))
  const title = await axNode('button', titleName)
  assert(title, 'Title missing from accessibility tree')
  console.log('AX list:', title.name.value)
  await tap('#title-1')
  assert.equal(await evaluate('document.activeElement.id'), 'back')
  const back = await axNode('button', /Back to list$/)
  assert(back?.properties?.some(property => property.name === 'focused' && property.value.value))
  assert(await axNode('heading', 'The Secret Garden'))
  assert.equal(await axNode('searchbox', 'Search titles'), undefined)
  console.log('AX detail:', back.name.value, 'focused, detail heading present, searchbox hidden')
  await tap('#back')
  const restoredTitle = await axNode('button', titleName)
  assert(restoredTitle?.properties?.some(property => property.name === 'focused' && property.value.value))
  assert.equal(await axNode('button', /Back to list$/), undefined)
  assert.equal(await evaluate('document.querySelector("#query").value'), 'Secret')
  const taps = await evaluate('window.tapEvidence')
  for (const target of ['title-1', 'back']) {
    assert(taps.some(tap => tap.target === target && tap.trusted && tap.pointerType === 'touch'))
    assert(taps.some(tap => tap.target === target && tap.trusted && tap.kind === 'touchstart'))
  }
  console.log('AX return: title focused, Back hidden, search value Secret retained')
  console.log('Trusted touch events:', JSON.stringify(taps.filter(tap => tap.target)))
}

run().catch(error => {
  console.error(error)
  process.exitCode = 1
}).finally(() => {
  socket?.close()
  edge.kill()
})
