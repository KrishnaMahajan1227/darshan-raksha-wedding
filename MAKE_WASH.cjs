/* Small alpha-only mattes for the illustrated leaves. No photo processing.
   Run after MAKE_PAPER.cjs to regenerate the embedded edge profiles. */
'use strict';
const fs=require('fs'),zlib=require('zlib');
const word=n=>{const b=Buffer.alloc(4);b.writeUInt32BE(n>>>0);return b};
function chunk(k,data){
 const b=Buffer.concat([Buffer.from(k),data]);let h=-1;
 for(const x of b){h^=x;for(let i=0;i<8;i++)h=h&1?0xedb88320^(h>>>1):h>>>1}
 return Buffer.concat([word(data.length),b,word(~h)]);
}
const clamp=q=>Math.min(1,Math.max(0,q)),smooth=q=>q*q*(3-2*q);
function pigment(name,lower,upper,hold,side=0){
 const W=144,H=156,A=Buffer.alloc(H*(W*2+1));
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){
   let u=x/(W-1),v=y/(H-1);
   if(side)[u,v]=[v,side<0?1-u:u];
   const f=.53*Math.sin(5.9*u+3.2*v)+.28*Math.sin(13*u-5*v)+.09*Math.cos(22*u-8*v)+.05*Math.sin(49*u+13*v);
   const n=.008*Math.sin(54*u+28*v)*Math.cos(83*u-29*v)+.004*Math.sin(135*u+230*v);
   const preserve=hold*Math.exp(-(((u-(name==="glass"?.285:name==="palm"?.747:name==="twilight"?.49:.34))*4.78)**2));
   // Thin translucent gouache curls back at the corners beyond the names.
   const rim=Math.pow(Math.abs(u-.5)*2,1.8);
   const start=lower+f*.10+preserve+rim*(side?.102:.041);
   const end=upper-.023*Math.cos(u*7+1)+rim*.07;
   let q=clamp((v+n-start)/(end-start));
   // Protect the near eye and the ring on the edge nearest the paper.
   if(name==='portraitRim'||name==='hennaRim'){
     const lift=Math.exp(-(((u-.42)*3.25)**4));
     q*=1-lift*0.90*smooth(clamp((.945-v)/.19));
   }
   A[y*(W*2+1)+x*2+2]=Math.round(255*(1-smooth(q))*(1-smooth(clamp((v-.914)/.084))));
 }
 const png=Buffer.concat([Buffer.from('89504e470d0a1a0a','hex'),chunk('IHDR',Buffer.concat([word(W),word(H),Buffer.from([8,4,0,0,0])])),chunk('IDAT',zlib.deflateSync(A,{level:9})),chunk('IEND',Buffer.alloc(0))]);
 return '--'+name+':url(data:image/png;base64,'+png.toString('base64')+')';
}
const mattes=[pigment('blend',.47,.947,.012),pigment('glass',.615,.973,.175),pigment('palm',.564,.972,.155),pigment('velvet',.538,.987,.041),pigment('twilight',.512,.974,.059),pigment('ebb',.56,.966,.075,1),pigment('portraitRim',.654,.997,.057,1),pigment('flow',.613,.973,.069,-1),pigment('hennaRim',.62,.994,.062,-1)];
const file=__dirname+'/light.css';
const source=fs.readFileSync(file,'utf8').split('/* Embedded mattes */')[0];
fs.writeFileSync(file,source+'/* Embedded mattes */\n:root{'+mattes.join(';')+'}\n');
