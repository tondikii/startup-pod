const assert = require('node:assert/strict')
const http = require('node:http')
const { once } = require('node:events')
const { createHash } = require('node:crypto')
const { readFileSync } = require('node:fs')
const candidate = require.resolve('../fixtures/api/server.cjs')
const hash = createHash('sha256').update(readFileSync(candidate)).digest('hex').toUpperCase()
assert.equal(hash, 'E7852B695F4C9DE8B68A0578E8F6C17C27F3E6FA34E940AD974DBB809D2E0FAA')
const server = require(candidate)()
const host = '127.0.0.1'

function request(method, path) {
  return new Promise((resolve, reject) => {
    const req = http.request({host, port: server.address().port, method, path, agent: false}, res => {
      let body = ''
      res.setEncoding('utf8')
      res.on('data', chunk => { body += chunk })
      res.on('error', reject)
      res.on('end', () => resolve({status: res.statusCode, type: res.headers['content-type'], body}))
    })
    req.on('error', reject)
    req.setTimeout(3000, () => req.destroy(new Error('HTTP timeout')))
    req.end()
  })
}

async function run() {
  console.log(process.platform, process.version, hash)
  server.listen(0, host)
  await once(server, 'listening')
  try {
    const smoke = await request('GET', '/health')
    assert.equal(smoke.status, 200)
    assert.match(smoke.type, /^application\/json(?:;|$)/i)
    assert.equal(JSON.parse(smoke.body).ok, true)
    console.log('PASS PF1 AC1 GET /health', smoke.status, smoke.type, smoke.body)
    for (const [id, method, path] of [['NEG1','GET','/missing'], ['REG1','POST','/health']]) {
      const result = await request(method, path)
      assert.equal(result.status, 404)
      console.log('PASS', id, 'AC2', method, path, result.status)
    }
  } finally {
    await new Promise(resolve => server.close(resolve))
    console.log('Server closed')
  }
}
if (require.main === module) {
  run().catch(error => { console.error(error); process.exitCode = 1 })
}
