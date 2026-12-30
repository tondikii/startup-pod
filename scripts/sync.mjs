// Copy the shared guides each skill links to into that skill, so every skill installs on its own.
// node scripts/sync.mjs          write copies
// node scripts/sync.mjs --check  fail when a copy is missing, stale or unused
import fs from 'node:fs'
import path from 'node:path'
const check = process.argv.includes('--check')
const read = f => fs.readFileSync(f, 'utf8').replaceAll('\r\n', '\n')
const links = src => [...src.matchAll(/\]\(([^)#]+\.md)(?:#[^)]*)?\)/g)].map(m => m[1])
const problems = []
for (const skill of fs.readdirSync('skills')) {
  const root = path.join('skills', skill)
  const dest = path.join(root, 'references', 'shared')
  const own = fs.readdirSync(root, { recursive: true }).map(f => path.join(root, f))
    .filter(f => f.endsWith('.md') && !f.startsWith(dest + path.sep))
  const queue = own.flatMap(f => links(read(f))
    .map(l => path.join(path.dirname(f), l)).filter(l => path.dirname(l) === dest).map(l => path.basename(l)))
  const wanted = new Set()
  while (queue.length) {
    const name = queue.pop()
    if (wanted.has(name)) continue
    wanted.add(name)
    queue.push(...links(read(path.join('shared', name))).filter(l => !l.includes('/')))
  }
  const present = fs.existsSync(dest) ? fs.readdirSync(dest) : []
  for (const name of wanted) {
    const source = read(path.join('shared', name)), target = path.join(dest, name)
    if (fs.existsSync(target) && read(target) === source) continue
    problems.push(target)
    if (!check) { fs.mkdirSync(dest, { recursive: true }); fs.writeFileSync(target, source) }
  }
  for (const name of present.filter(n => !wanted.has(n))) {
    problems.push(path.join(dest, name) + ' (unused)')
    if (!check) fs.rmSync(path.join(dest, name))
  }
}
console.log(problems.length ? (check ? 'Out of sync:\n' : 'Updated:\n') + problems.join('\n') : 'Shared guides in sync')
if (check && problems.length) process.exitCode = 1
