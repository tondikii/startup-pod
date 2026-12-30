// Node 20+. Run from the checkout. Optional argument is an installed skill folder.
import fs from 'node:fs'
import path from 'node:path'
import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
const root = path.resolve('skills/startup-pod')
const files = base => fs.readdirSync(base,{recursive:true,withFileTypes:true})
  .filter(f=>f.isFile()).map(f=>path.relative(base,path.join(f.parentPath,f.name)).replaceAll('\\','/')).sort()
const list = files(root)
const entry = 'SKILL.md'
const visited = new Set()
const read = f=>fs.readFileSync(path.join(root,f),'utf8')
function visit(f){
  if(visited.has(f)) return
  assert(list.includes(f),'Missing or escaping link: '+f)
  visited.add(f)
  const src = read(f)
  assert(!/BRAINSTORM\.md|BUILD\.md|HANDOFF\.md|[A-Z]:[\\/]|\/Users\/|\/home\//.test(src),f)
  for(const [,target] of src.matchAll(/\]\(([^)]+)\)/g)){
    assert(!target.startsWith('/'),target)
    visit(path.posix.join(path.posix.dirname(f),target))
  }
}
visit(entry)
assert.deepEqual([...visited].sort(),list)
assert.match(read(entry),/^---\r?\nname: startup-pod\r?\ndescription: ".+"\r?\n---/)
const hash=createHash('sha256')
for(const f of list){
  const content=read(f).replaceAll('\r\n','\n')
  hash.update(f+'\0'+content+'\0')
  if(process.argv[2]){
    const installed=path.join(process.argv[2],f)
    assert(!fs.lstatSync(installed).isSymbolicLink())
    assert.equal(fs.readFileSync(installed,'utf8').replaceAll('\r\n','\n'),content,f)
  }
}
console.log(list.length,'reachable files',hash.digest('hex'),process.argv[2]||'source')
