// تشغيل: node server.js  ثم افتح http://localhost:3000  (بدون أي مكتبات)
const http=require('http'),fs=require('fs'),path=require('path');
const clients=new Map(),PORT=process.env.PORT||3000;
http.createServer((q,r)=>{
  const u=new URL(q.url,'http://x'),c=u.searchParams.get('c');
  if(u.pathname==='/events'){
    r.writeHead(200,{'Content-Type':'text/event-stream','Cache-Control':'no-cache',Connection:'keep-alive'});
    r.write(':ok\n\n');clients.set(r,c);q.on('close',()=>clients.delete(r));return;
  }
  if(u.pathname==='/send'&&q.method==='POST'){
    const b=[];let n=0;
    q.on('data',d=>{n+=d.length;if(n>16e6)q.destroy();else b.push(d)});
    q.on('end',()=>{const s=Buffer.concat(b).toString().replace(/\n/g,'');
      for(const [res,id] of clients)if(id!==c)res.write('data: '+s+'\n\n');
      r.writeHead(204);r.end()});
    return;
  }
  fs.readFile(path.join(__dirname,'arab-chat.html'),(e,d)=>{
    if(e){r.writeHead(500);return r.end('arab-chat.html not found')}
    r.writeHead(200,{'Content-Type':'text/html; charset=utf-8'});r.end(d)});
}).listen(PORT,()=>console.log('Chat running: http://localhost:'+PORT));
setInterval(()=>{for(const r of clients.keys())r.write(':hb\n\n')},20000);
