// node tests/install.mjs <path-to-skills-cli.mjs> <new-lab-directory>
import fs from 'node:fs'
import path from 'node:path'
import {promisify} from 'node:util'
import {execFile} from 'node:child_process'
const run=promisify(execFile)
const cli=path.resolve(process.argv[2])
const lab=path.resolve(process.argv[3])
const repo=process.cwd()
if(!path.relative(repo,lab).startsWith('..'+path.sep) && !path.isAbsolute(path.relative(repo,lab))) throw Error('Use a fresh directory outside the checkout')
fs.mkdirSync(lab)
const agents=['codex','claude-code','antigravity','antigravity-cli','opencode']
const results=await Promise.all(agents.map(async agent=>{
  const cwd=path.join(lab,agent)
  fs.mkdirSync(cwd)
  try{
    await run(process.execPath,[cli,'add',repo,'--skill','*','-a',agent,'--project','--copy','--no-config','--no-telemetry','-y'],{cwd,timeout:60000})
    const roots=new Set(fs.readdirSync(cwd,{recursive:true}).filter(f=>path.basename(f)==='SKILL.md').map(f=>path.dirname(path.dirname(path.join(cwd,f)))))
    if(roots.size!==1) throw Error('Expected one skills folder, found '+roots.size)
    const [root]=roots
    const names=fs.readdirSync(root).sort()
    if(names.join()!==fs.readdirSync('skills').sort().join()) throw Error('Installed '+names.join())
    const {stdout}=await run(process.execPath,['tests/validate.mjs',root])
    return [agent,path.relative(cwd,root),names.length+' skills',stdout.trim().split('\n').at(-1).split(' ').slice(0,3).join(' ')]
  }catch(e){process.exitCode=1;return [agent,'FAIL',e.message.slice(0,300),(e.stderr||e.stdout||'').toString().slice(-600)]}
}))
for(const r of results) console.log(...r)
