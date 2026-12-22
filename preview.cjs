'use strict';
// A small local production preview with byte-range support for the supplied MP3.
const fs=require('node:fs'),http=require('node:http'),path=require('node:path');
const dir=path.join(__dirname,'invitation-dist');
if(!fs.existsSync(dir+'/index.html'))throw Error('Run npm run build first.');
const port=Number(process.env.PORT||4173);
const mime={avif:"image/avif",html:'text/html; charset=utf-8',js:'text/javascript; charset=utf-8',css:'text/css',webp:'image/webp',png:'image/png',jpg:'image/jpeg',svg:'image/svg+xml',woff:'font/woff',woff2:'font/woff2',mp3:'audio/mpeg',json:'application/json',txt:'text/plain'};
http.createServer((req,res)=>{
  let pathname;
  try{pathname=decodeURIComponent(new URL(req.url,'http://localhost').pathname)}catch{res.writeHead(400);res.end();return}
  const filename=path.resolve(dir,'.'+(pathname==='/'?'/index.html':pathname));
  if(!filename.startsWith(dir+path.sep)||!fs.statSync(filename,{throwIfNoEntry:false})?.isFile()){
    res.writeHead(404);res.end('File unavailable');return;
  }
  const size=fs.statSync(filename).size;
  const range=req.headers.range?.match(/^bytes=(\d+)-(\d*)$/);
  const start=range?Number(range[1]):0,end=range?.[2]?Math.min(size-1,Number(range[2])):size-1;
  if(start>end){res.writeHead(416,{'Content-Range':'bytes */'+size});res.end();return}
  if(range)res.setHeader('Content-Range','bytes '+start+'-'+end+'/'+size);
  res.writeHead(range?206:200,{'Content-Type':mime[filename.split('.').pop()]||'application/octet-stream','Content-Length':end-start+1,'Cache-Control':pathname.startsWith("/releases/")?"public, max-age=31536000, immutable":"public, max-age=0, must-revalidate",'Accept-Ranges':'bytes'});
  if(req.method==='HEAD'){res.end();return}
  const stream=fs.createReadStream(filename,{start,end});
  res.on('close',()=>stream.destroy());stream.pipe(res);
}).listen(port,'127.0.0.1',()=>console.log('Preview at http://127.0.0.1:'+port));
