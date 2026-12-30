const http=require('node:http')
module.exports=()=>http.createServer((req,res)=>{
 if(req.method!=='GET'||req.url!=='/health'){res.writeHead(404); res.end();return}
 res.writeHead(200,{'content-type':'application/json'})
 res.end(JSON.stringify({ok:true}))
})
