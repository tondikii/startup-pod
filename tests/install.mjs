// node tests/install.mjs <path-to-skills-cli.mjs> <new-lab-directory>
import fs from 'node:fs'
import path from 'node:path'
import {execFileSync} from 'node:child_process'
const cli=path.resolve(process.argv[2])
const lab=path.resolve(process.argv[3])
const repo=process.cwd()
if(!path.relative(repo,lab).startsWith('..'+path.sep) && !path.isAbsolute(path.relative(repo,lab))) throw Error('Use a fresh directory outside the checkout')
fs.mkdirSync(lab)
let failed=false
for(const agent of ['codex','claude-code','antigravity','antigravity-cli','opencode']){
  const cwd=path.join(lab,agent)
  fs.mkdirSync(cwd)
  try{
    execFileSync(process.execPath,[cli,'add',repo,'--skill','startup-pod','-a',agent,'--project','--copy','--no-config','--no-telemetry','-y'],{cwd,stdio:'pipe',timeout:30000})
    const entries=fs.readdirSync(cwd,{recursive:true}).filter(f=>path.basename(f)==='SKILL.md')
    if(!entries.length) throw Error('No installation')
    for(const file of entries){
      console.log(agent,file)
      execFileSync(process.execPath,['tests/validate.mjs',path.dirname(path.join(cwd,file))],{stdio:'inherit'})
    }
  }catch(e){failed=true;console.error(agent,e.message,e.stdout?.toString().slice(-600))}
}
if(failed) process.exitCode=1
