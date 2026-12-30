const {spawn}=require('node:child_process')
const {pathToFileURL}=require('node:url')
const path=require('node:path')
const assert=require('node:assert/strict')
const fs=require('node:fs')
const profile=path.resolve(process.argv[2])
const edge=spawn('C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',['--headless','--disable-gpu','--no-first-run','--disable-background-networking','--disable-sync','--remote-debugging-port=0','--user-data-dir='+profile,pathToFileURL(path.resolve(__dirname,'../local65/visual/index.html')).href],{stdio:'ignore'})
let id=0, socket
const pending=new Map()
let sessionId
function call(method,params={}){
  const request={id:++id,method,params}
  if(sessionId) request.sessionId=sessionId
  return new Promise((resolve,reject)=>{
    const timer=setTimeout(()=>reject(Error(method+' timed out')),6000)
    pending.set(request.id,msg=>{clearTimeout(timer);msg.error?reject(Error(JSON.stringify(msg.error))):resolve(msg.result)})
    socket.send(JSON.stringify(request))
  })
}
const evaluate=async expression=>(await call('Runtime.evaluate',{expression,returnByValue:true})).result.value
async function key(key,code,windowsVirtualKeyCode){
  for(const type of ['keyDown','keyUp']) await call('Input.dispatchKeyEvent',{type,key,code,windowsVirtualKeyCode,nativeVirtualKeyCode:windowsVirtualKeyCode,text:type==='keyDown'&&key==='Enter'?'\r':undefined})
}
async function click(selector){
  const point=await evaluate(`(()=>{const r=document.querySelector(${JSON.stringify(selector)}).getBoundingClientRect();return {x:r.x+r.width/2,y:r.y+r.height/2}})()`)
  for(const type of ['mousePressed','mouseReleased']) await call('Input.dispatchMouseEvent',{type,...point,button:'left',clickCount:1})
}
async function run(){
 const endpoint=path.join(profile,'DevToolsActivePort')
 for(let i=0;i<60&&!fs.existsSync(endpoint);i++) await new Promise(resolve=>setTimeout(resolve,100))
 const [port]=fs.readFileSync(endpoint,'utf8').trim().split(/\r?\n/)
 const pages=await fetch('http://127.0.0.1:'+port+'/json/list').then(result=>result.json())
 socket=new WebSocket(pages.find(page=>page.type==='page').webSocketDebuggerUrl)
 socket.addEventListener('message',({data})=>{
  const msg=JSON.parse(data)
  pending.get(msg.id)?.(msg)
  pending.delete(msg.id)
 })
 await new Promise((resolve,reject)=>{
  socket.addEventListener('open',resolve,{once:true})
  socket.addEventListener('error',()=>reject(Error('Local Edge WebSocket failed')),{once:true})
 })
 for(const width of [Number(process.argv[3] || 320)]){
  await call('Emulation.setDeviceMetricsOverride',{width,height:800,deviceScaleFactor:1,mobile:false})
  for(let i=0;i<40;i++){
   if(await evaluate('!!document.querySelector("#title-1")')) break
   await new Promise(resolve=>setTimeout(resolve,100))
  }
  await call('Page.bringToFront')
  await key('Tab','Tab',9)
  assert.equal(await evaluate('document.activeElement.id'),'scenario')
  await key('Tab','Tab',9)
  assert.equal(await evaluate('document.activeElement.id'),'query')
  await call('Input.insertText',{text:'Secret'})
  await key('Tab','Tab',9)
  assert.equal(await evaluate('document.activeElement.id'),'title-1')
  assert(await evaluate('document.activeElement.matches(":focus-visible")'))
  await key('Enter','Enter',13)
  assert.equal(await evaluate('document.activeElement.id'),'back')
  assert(await evaluate('document.activeElement.matches(":focus-visible")'))
  await key(' ','Space',32)
  assert.equal(await evaluate('document.activeElement.id'),'title-1')
  assert.equal(await evaluate('document.querySelector("#query").value'),'Secret')
  await click('#title-1')
  assert.equal(await evaluate('document.activeElement.id'),'back')
  await click('#back')
  assert.equal(await evaluate('document.activeElement.id'),'title-1')
  assert.equal(await evaluate('document.querySelector("#query").value'),'Secret')
  console.log(width+'px: Tab order, visible focus, Enter open, Space Back, mouse Back, restored title focus and retained query passed')
 }
}
run().catch(error=>{console.error(error);process.exitCode=1}).finally(()=>{socket?.close();edge.kill()})





