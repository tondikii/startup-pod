const fs=require('node:fs')
const {pathToFileURL}=require('node:url')
const path=require('node:path')
const {execFileSync}=require('node:child_process')
const name=process.argv[2]
if (!['preview','before','after'].includes(name)) throw Error('expected preview, before or after')
const start=Date.now()
const edge='C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'
const output=execFileSync(edge,['--headless','--disable-gpu','--no-first-run','--disable-background-networking','--disable-sync','--no-default-browser-check','--user-data-dir='+path.resolve('profile'), '--window-size=1030,820','--virtual-time-budget=1500','--screenshot='+path.resolve(name+'.png'),'--dump-dom',pathToFileURL(path.resolve('matrix.html')).href+'?'+name],{timeout:25000,stdio:['ignore','pipe','pipe']}).toString()
const cases=JSON.parse(output.match(/<title>(.*?)<\/title>/)[1])
const result={name,elapsedMs:Date.now()-start,cases}
fs.writeFileSync(name+'.json',JSON.stringify(result,null,2))
console.log(result)
if(cases.some(c=>!c.ok)) process.exitCode=1
