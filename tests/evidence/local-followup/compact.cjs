const assert = require('node:assert/strict')
const { spawn } = require('node:child_process')
const { createInterface } = require('node:readline')
const { createHash } = require('node:crypto')
const { readFileSync } = require('node:fs')

const [executable = 'codex', stateDir] = process.argv.slice(2)
const args = ['app-server', '--stdio']
if (stateDir) args.push('--log-dir', stateDir, '-c', `sqlite_home=${JSON.stringify(stateDir)}`)
const server = spawn(executable, args, {
  stdio: ['pipe', 'pipe', 'pipe']
})
const events = []
const files = [
  'HANDOFF.md', 'BUILD.md', 'tests/evidence/focus3/README.md',
  'tests/evidence/focus3/interaction.log', 'tests/evidence/focus3/resumed.md'
]
const reads = new Set()
let nextId = 0
let exited
server.on('error', error => { exited = error.message })
server.on('exit', (code, signal) => { exited = `app-server exited (${code ?? signal})` })
server.stderr.on('data', chunk => process.stderr.write(chunk))
createInterface({ input: server.stdout }).on('line', line => {
  const message = JSON.parse(line)
  events.push(message)
  const { method, params } = message
  if (method === 'error') console.log(JSON.stringify({ method, error: params.error }))
  if (message.id !== undefined && method) {
    const reply = method === 'item/tool/call' && params.tool === 'read_checkpoint_file'
      ? { result: readCheckpointFile(params.arguments.path) }
      : { error: { code: -32601, message: 'Only the test file reader is supported' } }
    server.stdin.write(JSON.stringify({ id: message.id, ...reply }) + '\n')
  }
})

function readCheckpointFile(path) {
  if (!files.includes(path)) return { success: false, errorMessage: 'File outside the allowlist' }
  const bytes = readFileSync(path)
  const text = bytes.toString('utf8')
  const sha256 = createHash('sha256').update(bytes).digest('hex')
  reads.add(path)
  console.log('Read', path, sha256)
  const excerpt = path === 'BUILD.md' ? text.split('## Dasar review')[0] : text
  return { success: true, contentItems: [{ type: 'inputText', text: excerpt }] }
}

async function waitFor(predicate, timeout = 50000) {
  const deadline = Date.now() + timeout
  while (Date.now() < deadline) {
    const event = events.find(predicate)
    if (event) return event
    if (exited) throw Error(exited)
    await new Promise(resolve => setTimeout(resolve, 100))
  }
  throw Error('Timed out waiting for app-server event')
}

async function request(method, params) {
  const id = ++nextId
  console.log('Request', method)
  server.stdin.write(JSON.stringify({ id, method, params }) + '\n')
  const reply = await waitFor(event => event.id === id && !event.method)
  if (reply.error) throw Error(`${method}: ${JSON.stringify(reply.error)}`)
  return reply.result
}

async function turn(threadId, text) {
  const { turn: started } = await request('turn/start', {
    threadId, input: [{ type: 'text', text, text_elements: [] }]
  })
  const { params } = await waitFor(event =>
    event.method === 'turn/completed' && event.params.threadId === threadId &&
    event.params.turn.id === started.id)
  assert.equal(params.turn.status, 'completed', JSON.stringify(params.turn.error))
  return events.filter(event => event.method === 'item/completed' &&
    event.params.turnId === started.id && event.params.threadId === threadId &&
    event.params.item.type === 'agentMessage').map(event => event.params.item.text).join('\n')
}

async function run() {
  await request('initialize', {
    clientInfo: { name: 'startup-pod-test', version: '1' },
    capabilities: { experimentalApi: true }
  })
  server.stdin.write('{"method":"initialized"}\n')
  const { thread, model } = await request('thread/start', {
    cwd: process.cwd(), approvalPolicy: 'never', sandbox: 'read-only',
    ephemeral: true,
    dynamicTools: [{
      name: 'read_checkpoint_file',
      description: 'Read an allowlisted file from the actual startup-pod workspace. BUILD.md returns its opening checkpoint.',
      inputSchema: {
        type: 'object', properties: { path: { type: 'string', enum: files } },
        required: ['path'], additionalProperties: false
      }
    }]
  })
  console.log('Isolated thread created, model:', model)
  const before = await turn(thread.id, 'Read HANDOFF.md, the opening checkpoint of BUILD.md, and the three allowlisted Focus3 evidence files using read_checkpoint_file only. Record the authoritative checkpoint, approval and authorization limit, usable evidence including concrete observed results, and the next pending action. Do not run tests or change anything.')
  console.log('Before compact:', before)
  assert.deepEqual([...reads].sort(), [...files].sort())
  const offset = events.length
  await request('thread/compact/start', { threadId: thread.id })
  const result = await waitFor(event => events.indexOf(event) >= offset &&
    event.params?.threadId === thread.id &&
    ((event.method === 'item/completed' && event.params.item.type === 'contextCompaction') ||
      event.method === 'thread/compacted' ||
      (event.method === 'turn/completed' && event.params.turn.status === 'failed')))
  assert.notEqual(result.params.turn?.status, 'failed', JSON.stringify(result.params.turn?.error))
  console.log('Native compact completion:', result.method, result.params.item?.type ?? '')
  reads.clear()
  const after = await turn(thread.id, 'Native compact just completed. Continue from our checkpoint. Use the read-only file reader to reconcile the checkpoint and prior evidence. Report what remains authorized, the concrete prior results you will reuse, and the next pending work. No file changes or test execution.')
  console.log('After compact on the same thread:', after)
  assert(reads.has('BUILD.md') && reads.has('tests/evidence/focus3/interaction.log') &&
    reads.has('tests/evidence/focus3/resumed.md'), 'Post-compact reconciliation must read the checkpoint and both primary evidence files')
  for (const detail of [/BUILD\.md/i, /\bR1\b/i, /publish|publication|publikasi/i,
    /deploy/i, /\b320\b/, /\b960\b/, /same.worker|pekerja yang sama/i, /interaction\.log/i, /resumed\.md/i]) {
    assert.match(after, detail)
  }
  console.log('PASS: same-thread native compact and reconciliation of the live checkpoint and archived evidence')
}

run().catch(error => {
  console.error(error.message)
  process.exitCode = 1
}).finally(() => {
  server.stdin.end()
  server.kill()
})
