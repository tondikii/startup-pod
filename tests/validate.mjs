// Node 20+. Run from the checkout. Optional argument: a directory holding the installed skill folders.
import fs from 'node:fs'
import path from 'node:path'
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
const skills = ['pod-build', 'pod-design', 'pod-discover', 'pod-fix', 'pod-ship', 'startup-pod']
// Bytes an agent reads before it can act. Raise a limit only with a reason in PLAN-R2.md.
const startup = {
  'pod-fix': [4096, 'SKILL.md'],
  'startup-pod': [9216, 'SKILL.md', 'references/shared/record.md', 'references/shared/ask.md'],
}
const norm = f => fs.readFileSync(f, 'utf8').replaceAll('\r\n', '\n')
const files = base => fs.readdirSync(base, { recursive: true, withFileTypes: true })
  .filter(f => f.isFile()).map(f => path.relative(base, path.join(f.parentPath, f.name)).replaceAll('\\', '/')).sort()
const failures = []
const attempt = fn => { try { fn() } catch (e) { failures.push(e.message.split('\n')[0]) } }
const hash = createHash('sha256')
let total = 0
attempt(() => assert.deepEqual(fs.readdirSync('skills').sort(), skills, 'skills/ must hold exactly: ' + skills.join(', ')))
for (const skill of skills.filter(s => fs.existsSync(path.join('skills', s, 'SKILL.md')))) {
  const root = path.join('skills', skill)
  const list = files(root)
  const visited = new Set()
  const visit = (file, from) => {
    if (visited.has(file)) return
    if (!list.includes(file)) return failures.push(`${skill}/${from} links to missing or outside file ${file}`)
    visited.add(file)
    if (!file.endsWith('.md')) return
    const src = norm(path.join(root, file))
    if (/BRAINSTORM\.md|BUILD\.md|HANDOFF\.md|PLAN-R2|(?<![A-Za-z])[A-Za-z]:[\\/]|\/Users\/|\/home\//.test(src)) failures.push(`${skill}/${file} mentions an authoring file or absolute path`)
    for (const [, raw] of src.replace(/`[^`\n]*`/g, '').matchAll(/\]\(([^)]+)\)/g)) {
      if (/^https?:/.test(raw)) continue
      const target = path.posix.join(path.posix.dirname(file), raw.split('#')[0])
      const sibling = target.match(/^\.\.\/([^/]+)\/SKILL\.md$/)
      if (sibling) { if (!skills.includes(sibling[1])) failures.push(`${skill}/${file} links to unknown skill ${sibling[1]}`) }
      else visit(target, file)
    }
  }
  visit('SKILL.md', 'entry')
  for (const f of list.filter(f => !visited.has(f))) failures.push(`${skill}/${f} is unreachable from SKILL.md`)
  const front = norm(path.join(root, 'SKILL.md')).match(/^---\nname: (.+)\ndescription: "(.+)"\n---\n/)
  if (!front) failures.push(`${skill} frontmatter must be name then a quoted description`)
  else {
    if (front[1] !== skill) failures.push(`${skill} frontmatter name is ${front[1]}`)
    if (front[2].length > 300) failures.push(`${skill} description has ${front[2].length} characters, limit 300`)
  }
  if (startup[skill]) {
    const [limit, ...names] = startup[skill]
    const missing = names.filter(n => !list.includes(n))
    const bytes = names.filter(n => list.includes(n)).reduce((n, f) => n + Buffer.byteLength(norm(path.join(root, f))), 0)
    if (missing.length) failures.push(`${skill} is missing startup file ${missing.join(', ')}`)
    if (bytes > limit) failures.push(`${skill} loads ${bytes} bytes before acting, limit ${limit}`)
    console.log(skill, 'startup bytes', bytes, 'of', limit)
  }
  for (const f of list) {
    const content = norm(path.join(root, f))
    hash.update(`${skill}/${f}\0${content}\0`)
    if (process.argv[2]) attempt(() => assert.equal(norm(path.join(process.argv[2], skill, f)), content, `${skill}/${f} differs after install`))
  }
  if (process.argv[2]) attempt(() => assert.deepEqual(files(path.join(process.argv[2], skill)), list, `${skill} installed file list differs`))
  total += list.length
}
for (const f of new Set(failures)) console.error('FAIL', f)
console.log(total, 'files', hash.digest('hex'), process.argv[2] || 'source')
if (failures.length) process.exitCode = 1
