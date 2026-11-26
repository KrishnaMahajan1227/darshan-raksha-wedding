/** Optional standalone preview, including HTTP range requests for video. Windows-safe. */
import http from 'node:http';
import {createReadStream, existsSync, statSync} from 'node:fs';
import {resolve, extname, relative, isAbsolute} from 'node:path';
const root=resolve('dist');
if (!existsSync(resolve(root,'index.html'))) {
  console.error('Build not found: run npm run build before preview.');
  process.exit(1);
}
const port=Number(process.env.PORT||4173);
const mime={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.mjs':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.svg':'image/svg+xml','.jpg':'image/jpeg','.jpeg':'image/jpeg','.png':'image/png','.webp':'image/webp','.mp4':'video/mp4','.json':'application/json','.webmanifest':'application/manifest+json','.ics':'text/calendar; charset=utf-8'};
http.createServer((req,res)=>{
  try {
    const requestPath=decodeURIComponent((req.url||'/').split('?')[0]);
    const file=resolve(root,requestPath==='/' ? 'index.html' : requestPath.replace(/^[\/]+/,''));
    const rel=relative(root,file);
    if (rel==='..' || rel.startsWith('..\\') || rel.startsWith('../') || isAbsolute(rel)) {
      res.writeHead(403);res.end('Forbidden');return;
    }
    if (!existsSync(file) || !statSync(file).isFile()) {
      res.writeHead(404);res.end('Not found');return;
    }
    const total=statSync(file).size,range=req.headers.range;
    const headers={'Content-Type':mime[extname(file)]||'application/octet-stream','Accept-Ranges':'bytes','Cache-Control':'public, max-age=300'};
    if(range){
      const m=range.match(/^bytes=(\d+)-(\d*)$/);
      if(m){
        const start=Number(m[1]),end=m[2]?Math.min(Number(m[2]),total-1):total-1;
        if(start>=total||start>end){res.writeHead(416,{'Content-Range':`bytes */${total}`});res.end();return;}
        res.writeHead(206,{...headers,'Content-Length':end-start+1,'Content-Range':`bytes ${start}-${end}/${total}`});
        if(req.method==='HEAD')res.end();else createReadStream(file,{start,end}).pipe(res);
        return;
      }
    }
    res.writeHead(200,{...headers,'Content-Length':total});
    if(req.method==='HEAD')res.end();else createReadStream(file).pipe(res);
  } catch(err){res.writeHead(500);res.end(String(err));}
}).listen(port,'127.0.0.1',()=>console.log(`Invitation preview: http://localhost:${port}`));
