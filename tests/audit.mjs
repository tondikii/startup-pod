// Audit trace links from the approved matrix. This does not grade language-model behavior.
import fs from 'node:fs'
import assert from 'node:assert/strict'
const root='skills/startup-pod/'
const spec=fs.readFileSync('BUILD.md','utf8')
const rows=[...spec.matchAll(/^\| ([A-Z]{2,})(\d+) \| ([^|]+) \| ([^|]+) \| ([^|]+) \|\r?$/gm)]
assert.equal(rows.length,138)
const ids=new Set(rows.map(r=>r[1]+r[2]))
assert.equal(ids.size,rows.length)
const routes={
 TEAM:'1 SKILL', GATE:'1 references/gates',RESUME:'1 references/state',
 PM:'2 roles/pm templates/spec', ART:'2 templates/spec references/foundation',
 PREP:'3 references/foundation',ARCH:'3 roles/principal',HOST:'3 roles/devops',
 UX:'4 roles/ux',RESEARCH:'4 references/research',DESIGN:'4 roles/design',
 QA:'5 roles/qa templates/test-plan',
 PLAN:'6 references/plan templates/implementation-plan',
 BUILD:'7 references/build roles/backend roles/frontend',GIT:'7 references/git',REVIEW:'7 references/review roles/reviewer',
 FIX:'8 references/verification',SHIP:'8 references/release roles/devops',
 PORT:'9 harness/codex harness/claude-code harness/antigravity harness/opencode',
 CASE:'10'
}
const touched=new Set()
const tasks=new Set()
const lines=['ID,Task,Source,Files,SourceReview,ObservedCase,Local65Evidence']
const localEvidence={
 Scope:'spec', Ready:'delegated discovery', Legacy:'offline audit and advice',
 Prep:'starter and plan', Repair:'local implementation', Museum:'mock research',
 Reading:'fixture and render', Delivery:'local packaging and advice',
 Pairing:'delegated feasibility', Risk:'initial advice',
 Focus3:'timed Edge renders and worker handoffs'
}
const seen=new Map()
for(const [code,items] of Object.entries({
 Scope:'PM05 PM06 PM08 PM09 HOST01',
 Pairing:'PREP02 HOST02',
 Risk:'TEAM07 RESUME04 REVIEW03',
 Focus3:'TEAM07 RESUME04 REVIEW03',
 Ready:'TEAM05 PM03 PM11 PM12',
 Legacy:'ARCH03 ARCH04 PLAN10 BUILD10 GIT02 PORT02',
 Prep:'GATE06 ART01 PREP01 ARCH02 ARCH05 ARCH06 ARCH07 HOST05 HOST06 PLAN03 PLAN05 PLAN06',
 Repair:'PLAN02 PLAN04 PLAN12 BUILD02 BUILD05 BUILD06 BUILD11 GIT01 GIT03 GIT04 REVIEW02',
 Museum:'UX01 UX02 UX03 RESEARCH01 RESEARCH02 RESEARCH03 RESEARCH04 RESEARCH05',
 Reading:'ART02 UX04 DESIGN04 DESIGN05 DESIGN06 DESIGN07 DESIGN08 DESIGN09',
 Delivery:'FIX09 REVIEW05 SHIP01 SHIP03 SHIP06 SHIP10',
 D:'TEAM01 TEAM02 TEAM04 PM01 PM02 PM04 PM07 GATE01 CASE01',
 B:'TEAM04 TEAM06 GATE01 GATE02 GATE03 GATE05 PM10 PREP04 PLAN01 PLAN07 BUILD03 REVIEW01',
 V:'GATE02 GATE05 PREP03 DESIGN03 RESUME02',
 S:'RESUME01 RESUME02 RESUME03 PLAN13',
 P:'TEAM02 TEAM03 TEAM06 PLAN07 BUILD01 BUILD04 BUILD07 BUILD08 BUILD09 RESUME03 GATE03',
 E:'PLAN07 PLAN11 PLAN13',
 Q:'QA01 QA02 QA03 QA04 QA05 QA06 QA07 QA08 PREP03 CASE02 CASE03',
 M:'PLAN08 PLAN09 PLAN13 CASE06 CASE07 CASE08',
 F:'PM01 PM02 CASE05',
 X2:'FIX06 REVIEW04 CASE04',
 G:'RESUME02 DESIGN01 DESIGN02 GATE05',
 H:'ARCH01 HOST03 HOST04 FIX02',
 A:'GATE04 QA07 REVIEW04 FIX03 FIX04 FIX07',
 X:'FIX01 FIX03 FIX05 FIX06 FIX07 FIX08 BUILD03 CASE04',
 R:'GATE04 SHIP02 SHIP04 SHIP05 SHIP07 SHIP08 SHIP09',
 I:'PORT01 PORT03 PORT04'
})){
 for(const id of items.split(' ')){
   assert(ids.has(id),id)
   seen.set(id,[seen.get(id),code].filter(Boolean).join(' '))
 }
}
for(const [,g,n,src,rule,proof] of rows){
 const id=g+n
 assert(rule.trim()&&proof.trim()&&src.trim())
 const [t,...stems]=routes[g].split(' ')
 tasks.add(t)
 assert(spec.includes('| T'+t+' '))
 const files=stems.map(s=>root+s+'.md')
 if(g==='TEAM') files.push(...fs.readdirSync(root+'roles').sort().map(f=>root+'roles/'+f))
 if(g==='PLAN') files.push(root+'templates/implementation-plan.md')
 if(g==='PORT') files.push(root+'SKILL.md')
 if(g==='CASE') files.push('tests/rubric.md','tests/prompts.md')
 if(g==='PORT') files.push('README.md')
 for(const f of files){
   assert(fs.statSync(f).size>0,f)
   touched.add(f)
 }
 const cases=seen.get(id)||'untested'
 const evidence=cases.split(' ').map(code=>localEvidence[code]).filter(Boolean)
 lines.push([id,'T'+t,src.replaceAll(',','/'),files.join(' '),g==='CASE'?'illustrative':'reviewed',cases,evidence.join(' / ')].join(','))
}
assert.equal(tasks.size,10)
for(const f of fs.readdirSync(root,{recursive:true})){
 if(f.endsWith('.md')) assert(touched.has(root+f.replaceAll('\\','/')),f)
}
const file='tests/evidence/coverage.csv'
const output=lines.join('\n')+'\n'
if(process.argv.includes('--write')) fs.writeFileSync(file,output)
else assert.equal(fs.readFileSync(file,'utf8').replaceAll('\r\n','\n'),output)
console.log(ids.size,'unique IDs,',Object.keys(routes).length,'groups,',tasks.size,'tasks,',seen.size,'linked to at least one observation (not a pass count)')
