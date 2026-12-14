/* Build-time textures. No painting is sampled. The mask has frayed paper fibres at the cut. */
const fs = require("node:fs"), zlib = require("node:zlib");
const num=n=>{let b=Buffer.alloc(4);b.writeUInt32BE(n>>>0);return b};
function part(key,data){
 const b=Buffer.concat([Buffer.from(key),data]);let c=-1;
 for(const x of b){ c^=x;for(let i=0;i<8;i++) c=c&1?0xedb88320^(c>>>1):c>>>1; }
 return Buffer.concat([num(data.length),b,num(~c)]);
}
const clamp=x=>Math.min(255,Math.max(0,Math.round(x)));
function gen(name,w,h,calc){
 const buf=Buffer.alloc((w*2+1)*h);
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
  let idx=y*(w*2+1)+1+x*2,[v,a]=calc(x/w,y/h);
  buf[idx]=clamp(v);buf[idx+1]=clamp(a)
 }
 const hdr=Buffer.concat([num(w),num(h),Buffer.from([8,4,0,0,0])]);
 fs.writeFileSync(__dirname+'/assets/'+name+'.png',Buffer.concat([
  Buffer.from('89504e470d0a1a0a','hex'),part('IHDR',hdr),part('IDAT',zlib.deflateSync(buf,{level:9})),part('IEND',Buffer.alloc(0))]));
}
let seed=937721;function rand(){return (seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296}
function field(n){
 let a=Array.from({length:n*n},()=>rand()-.5);
 const pos=(x,y)=>a[(x%n)+n*(y%n)],mix=(a,b,q)=>a+q*q*(3-2*q)*(b-a);
 return (u,v)=>{u=(u+6)*n;v=(v+6)*n;let x=u|0,y=v|0;
 return mix(mix(pos(x,y),pos(x+1,y),u-x),mix(pos(x,y+1),pos(x+1,y+1),u-x),v-y)}
}
const a=field(6),b=field(23),c=field(73),d=field(191);
gen('fibre',216,216,(x,y)=>[0,7+7*a(x,y)+6*b(x,y)+7*c(x,y)+18*(rand()-.5)]);
function shore(x,y){
 if(y<.69)return [0,255];
 const v=y+.09*a(x,y)+.054*b(x,y)+.027*c(x*1.8,y)+.012*d(x*2,y)+.015*(rand()-.5);
 let q=Math.min(1,Math.max(0,(v-.725)/.253));
 return [0,255*(1-q*q*(3-2*q))];
}
gen('wash',604,540,shore);
gen('margin',460,540,(x,y)=>shore(y,1-x));
gen('foreedge',460,540,(x,y)=>shore(y,x));

 // Standalone file pages need inline masks in browsers that restrict file origins.
 const masks=['wash','margin','foreedge'].map(name=>'--'+name+':url(data:image/png;base64,'+
   fs.readFileSync(__dirname+'/assets/'+name+'.png').toString('base64')+')');
 fs.writeFileSync(__dirname+'/local.css',':root{'+masks.join(';')+'}\n');
