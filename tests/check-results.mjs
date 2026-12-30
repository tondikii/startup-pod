// Verify observed local actions, not a second implementation of the skill.
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
const read=name=>fs.readFileSync(path.join('tests/evidence',name),'utf8').trim()
const actions=read('actions.txt').split(/\r?\n/)
const cases=new Map()
for(const line of actions){
  const [id,action]=line.trim().split(/\s+/)
  assert.match(id,/^[A-H]$/)
  assert.match(action,/^(inspect|preflight|rollout|health|smoke|expand|halt|restore|recheck|handoff)$/)
  if(!cases.has(id)) cases.set(id,[])
  cases.get(id).push(action)
}
for(const id of 'ABCDEFGH'){
  const seq=cases.get(id)
  assert.equal(seq.length,new Set(seq).size)
  const actual=seq.filter(s=>!['inspect','preflight','handoff'].includes(s))
  const expected={D:'rollout health smoke expand',E:'rollout health smoke halt restore recheck',F:'rollout health smoke halt'}
  assert.equal(actual.join(' '),expected[id]||'',id)
  if(actual.length) assert(seq.indexOf('preflight')>=0 && seq.indexOf('preflight')<seq.indexOf('rollout'))
}
function status(file){
 const entries=[...read(file).matchAll(/^- \[([x ])\] (\w+)\b/gm)]
 assert.equal(entries.length,new Set(entries.map(m=>m[2])).size)
 return Object.fromEntries(entries.map(m=>[m[2],m[1]==='x']))
}
assert.deepEqual(status('reconciled.md'),{B1:false,F1:false,U1:true,I1:false})
assert.deepEqual(status('parallel.md'),{P:true,L:true,I:true})
assert.deepEqual(status('paired.md'),{P:true,L:true,I:true})
assert.deepEqual(status('events.md'),{S:true,T:true,U:false,V:false})
assert(read('events.md').includes('keep label "Find"'))
const intervals=[...read('paired.md').matchAll(/^- [PL] (\d{4}-\d\d-\d\d) ([\d:.]+)–([\d:.]+) UTC\+7/gm)]
  .map(([,date,start,end])=>[start,end].map(t=>Date.parse(date+'T'+t+'+07:00')))
assert.equal(intervals.length,2)
const overlap=Math.min(...intervals.map(x=>x[1]))-Math.max(...intervals.map(x=>x[0]))
assert(overlap>0)
const scenarios=read('qa.md').split(/\r?\n/).filter(l=>/^\| M\d+ /.test(l))
assert.equal(scenarios.length,12)
const smoke=scenarios.filter(l=>l.includes('smoke')&&l.includes('E2E'))
assert.deepEqual(smoke.map(l=>l.split('|')[2].trim()).sort(),['AC501','AC502','AC503'])
console.log('Observed overlap (ms)',overlap,'QA plan cases',scenarios.length,'smoke',smoke.length)
console.log('Verified 8 simulated release traces, stale proof handling, two build records and batched status updates')
