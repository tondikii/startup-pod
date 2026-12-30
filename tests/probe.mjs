// Offline startup handshake. No model turn. Run in an isolated installed project.
import {spawn} from 'node:child_process'
import {createInterface} from 'node:readline'
import path from 'node:path'
const claude=!!process.argv[2]
const cwd=process.cwd()
const home=path.join(cwd,'profile')
const child=spawn(process.argv[2]||'codex.exe',claude?['-p','--input-format','stream-json','--output-format','stream-json','--verbose']:['app-server'],{
 env:{...process.env,HOME:home,USERPROFILE:home,CODEX_HOME:path.join(home,'.codex'),CLAUDE_CONFIG_DIR:path.join(home,'.claude'),CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC:'1'},
 stdio:['pipe','pipe','pipe']
})
const send=obj=>child.stdin.write(JSON.stringify(obj)+'\n')
const timer=setTimeout(()=>{console.log('timeout');child.kill()},20000)
child.on('exit',()=>clearTimeout(timer))
child.stderr.on('data',()=>{})
process.exitCode=1
createInterface({input:child.stdout}).on('line',line=>{
 let res
 try{res=JSON.parse(line)}catch{return}
 if(!claude && res.id===1){
  send({method:'initialized'})
  send({method:'skills/list',id:2,params:{cwds:[cwd],forceReload:true}})
 }else if(res.id===2 || res.type==='control_response'){
  const data=res.result?.data?.[0]?.skills??res.response?.response?.commands??[]
  const skill=data.find(s=>s.name==='startup-pod')
  console.log(JSON.stringify({count:data.length,name:skill?.name,enabled:skill?.enabled,path:skill?.path,error:res.error?.message}))
  if(skill && skill.enabled!==false) process.exitCode=0
  child.stdin.end()
  child.kill()
 }
})
send(claude?{type:'control_request',request_id:'1',request:{subtype:'initialize'}}:{id:1,method:'initialize',params:{clientInfo:{name:'local-skill-check',version:'1'}}})
