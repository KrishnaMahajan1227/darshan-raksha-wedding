'use strict';
/*
 * Effects live in two coordinate systems. The light and water travel with the
 * photograph. Airborne petals travel past the viewer, across the entire frame.
 * Canvas is write-only, so this also works with the local file protocol.
 */
function createAtmosphere(stage){
 const make=(w,h)=>{
   const el=document.createElement('canvas');
   el.width=w;el.height=h;return el;
 };
 const tau=Math.PI*2,{sin,cos,pow}=Math;
 const clamp=x=>Math.min(1,Math.max(0,x));
 const fields=make(1,1),air=make(1,1);
 const field=fields.getContext('2d'),sky=air.getContext('2d');
 air.className='air';stage.append(air);
 let page,wide,width,height,age=0,previous=0,slow=0,interval=1000/32,dirty=true;
 const glow=(colors)=>{
   const disc=make(96,96),ctx=disc.getContext('2d'),gradient=ctx.createRadialGradient(48,48,0,48,48,48);
   for(const [offset,color] of colors)gradient.addColorStop(offset,color);
   ctx.fillStyle=gradient;ctx.fillRect(0,0,96,96);return disc;
 };
 const amber=glow([[0,'#fff5c9'],[.09,'#ffdc85d9'],[.31,'#ffaf4850'],[.68,'#fa911516'],[1,'#ff8a0400']]);
 const sun=glow([[0,'#fff5d5cc'],[.33,'#ffde9f75'],[1,'#ffc67100']]);
 const bokeh=glow([[0,'#ffe6aaca'],[.51,'#ffc56c9c'],[.64,'#ffc56cb3'],[.8,'#ffb0493b'],[1,'#ffb04900']]);
 function spot(ctx,texture,x,y,size,a){
   if(a<=0)return;
   ctx.globalAlpha=clamp(a);
   ctx.drawImage(texture,x-size/2,y-size/2,size,size);
 }
 // Deterministic placement also makes replay independent of screen refresh rate.
 let seed=27411;
 const random=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
 const motes=Array.from({length:100},(_,i)=>({
   x:random(),y:random(),phase:random()*tau,depth:pow(random(),1.45),
   speed:.68+random()*.64,tilt:random()-.5,index:i
 })).sort((a,b)=>a.depth-b.depth);
 // One packed turn of each curved petal surface. See BUILD_PETALS.js.
 const atlas=new Image();
 atlas.decoding='async';atlas.fetchPriority='low';
 function loadAtlas(){if(!simple()&&!atlas.src){atlas.src=asset('assets/petals.webp');atlas.decode().catch(()=>{})}}
 loadAtlas();
 function shower(t,id){
   if(!atlas.naturalWidth)return;
   const haldi=id==='haldi',entry=id==='invitation';
   const limit=haldi?(wide?82:54):entry?(wide?32:21):(wide?24:16);
   const unit=Math.min(1.25,Math.max(.78,height/820));
   for(const p of motes){
     if(p.index>=limit)continue;
     const z=p.depth,a=p.phase;
     const progress=(p.y+t*(.068+.084*z)*p.speed)%1;
     const drift=t*.84*p.speed+a;
     const y=(progress*1.22-.11)*height+sin(2*drift)*9;
     const x=p.x*width+(.24+z)*unit*(48*sin(drift)+19*cos(2.18*drift)+30*sin(.65*t));
     const inCopy=haldi?(wide?x>.52*width:y<height*.51):entry?y>height*.67:(wide?y>height*.53:y>height*.48);
     const alpha=clamp((.64+z*.42)*(inCopy?.41:1)*clamp(9*progress)*clamp(10*(1-progress)));
     const size=(7+z*z*27)*unit*(haldi?1.1:.91);
     const hue=haldi?(p.index%3?2:3):(p.index%4?0:1);
     const frame=hue*48+Math.floor((t*.28*p.speed+a)*48)%48;
     sky.save();
     sky.translate(x,y);sky.rotate(a+1.12*sin(drift*1.7)+p.tilt*t);
     sky.globalAlpha=alpha;
     sky.drawImage(atlas,frame%16*56,Math.floor(frame/16)*56,56,56,-size*.5,-size*.5,size,size);
     sky.restore();
   }
 }
 function lanterns(t){
   const unit=Math.min(width,height);
   sky.globalCompositeOperation='lighter';
   for(const p of motes){
     const z=p.depth,u=(p.y+t*(.016+.024*z)*p.speed)%1;
     const x=p.x*width+sin(p.phase+t*.47)*29,y=height*(1.07-u*1.17);
     const out=p.index%5===0;
     const a=(.58+.34*sin(p.phase*2+t*1.4))*clamp(6*u)*clamp(6*(1-u));
     const nearText=wide?x<width*.47:y<height*.5;
     const size=out?unit*(.027+.105*z):3+z*13;
     spot(sky,out?bokeh:amber,x,y,size,a*(out?.5:.98)*(nearText?.55:1));
   }
   sky.globalCompositeOperation='source-over';
 }
 const ripples=make(1,1);
 let surface=null;
 function pool(t,img){
   const W=fields.width,H=fields.height;
   const start=wide?.701:.646;
   if(!surface){
     // Cache a small copy of just the water, so the GPU never needs to
     // resample the complete source photograph for each individual ripple.
     ripples.width=W; ripples.height=Math.ceil((1-start)*H);
     surface=ripples.getContext('2d');
     surface.drawImage(img,0,start*img.naturalHeight,img.naturalWidth,(1-start)*img.naturalHeight,0,0,W,ripples.height);
   }
   const count=40, band=(1-start)*H/count;
   field.save();field.globalAlpha=.71;
   // Reflections only move between the two receding banks of the tank.
   field.beginPath();field.moveTo(W*.32,H*start);field.lineTo(W*.68,H*start);
   field.lineTo(W*.96,H);field.lineTo(W*.04,H);field.clip();
   for(let i=0;i<count;i++){
     const d=i/count,y=start+(1-start)*d;
     const shift=(sin(i*1.2+t*1.7)+.63*sin(i*.39-t*1.32))*d*2.4;
     const tilt=sin(i*.58+t*1.3)*.0024*d;
     field.drawImage(ripples,0,d*ripples.height+tilt*H,W,band,shift,y*H,W,band+.35);
   }
   field.restore();
 }
 function light(t,x,y,r,a){
   spot(field,amber,fields.width*x,fields.height*y,fields.width*r,a);
 }
 // Light positions use source-photo coordinates, not screen coordinates.
 const lamps=[
   [[.109,.53,.26],[.16,.61,.11],[.37,.639,.13],[.61,.631,.13],[.021,.881,.26],[.95,.744,.09]],
   [[.376,.085,.18],[.819,.156,.27],[.753,.148,.11],[.503,.24,.085],[.303,.218,.09],[.466,.672,.11],[.79,.306,.08]]
 ];
 const gems=[
   [[.313,.614],[.355,.66],[.31,.744],[.377,.605],[.447,.621],[.51,.622],[.605,.616],[.765,.605],[.82,.65],[.828,.737]],
   [[.225,.733],[.291,.703],[.317,.73],[.356,.743],[.407,.714],[.441,.842],[.281,.866],[.178,.797]]
 ];
 function celebration(t){
   const points=lamps[+wide];
   points.forEach(([x,y,r],i)=>light(t,x,y,r,.57+.19*sin(2.4*t+i)+.13*sin(5*t+2*i)));
   // Each festoon is illuminated along its own catenary.
   const arcs=wide?[[.478,.86,.382,.382,.058],[.569,.878,.356,.36,.047]]:
    [[.145,.985,.54,.51,.063],[.172,.837,.574,.555,.044],[.06,.6,.612,.605,.026]];
   for(const [x0,x1,y0,y1,sag] of arcs){
     for(let j=0;j<=22;j++){
       const k=j/22;
       light(t,x0+(x1-x0)*k,y0*(1-k)+y1*k+4*sag*k*(1-k),wide?.029:.041,.1+.66*pow(.5+.5*cos(k*6-t*1.42),5));
     }
   }
 }
 function vows(t){
   const x=wide?.504:.504,y=wide?.544:.48;
   const wave=.48+.22*sin(6*t)+.18*sin(13*t+1)+.11*sin(22*t);
   light(t,x,y,wide?.093:.22,.47+wave*.45);
   light(t,x,y-.009*wave,.04,.96);
   for(const side of [-1,1]){
     light(t,.5+side*(wide?.276:.217),wide?.46:.42,.066,.52+sin(5*t+side)*.13);
   }
   for(let j=0;j<9;j++){
     const u=(j*.273+t*.39)%1;
     light(t,x+.014*sin(j*1.2+t*2)*u,y-u*.099,.009,(1-u)*.86);
   }
 }
 // A travelling beam uses the original silk, henna or metal texture as its
 // luminance mask. No replacement artwork or drawing is placed over the hand.
 function relight(t,img,id){
   const w=fields.width,h=fields.height;
   let x,y;
   if(id==='bangles'){
     x=wide?.31-.205*cos(.92*t):.53-.39*cos(.92*t);y=wide?.782:.69;
     field.save();field.translate(x*w,y*h);field.rotate(-.24);
     field.scale(.38,1);spot(field,sun,0,0,w*.53,.85);field.restore();
   }else{
     const henna=id==='mehendi',gold=id==='haldi';
     x=(wide?(henna?.68:gold?.26:.6):.56)+sin(.71*t)*.16;
     y=(henna?(wide?.58:.25):gold?(wide?.74:.61):.26)+cos(.67*t)*.04;
     spot(field,sun,x*w,y*h,.81*w,.62);
     for(let j=0;j<10;j++){
       const a=j*4.91;
       spot(field,sun,(x+.27*sin(a+.39*t))*w,(y+.14*cos(a+.48*t))*h,w*(.08+.11*(j%4)/3),.36);
     }
   }
   field.globalAlpha=1;
   field.globalCompositeOperation='source-in';field.drawImage(img,0,0,w,h);
   field.globalCompositeOperation='source-over';
   if(id==='bangles'){
     for(const [u,v] of gems[+wide]){
       const a=pow(clamp(1-Math.abs(u-x)*8),2);
       light(t,u,v,wide?.045:.098,a*.84);
     }
   }
 }
 function scale(){
   wide=matchMedia('(orientation:landscape)').matches;
   width=stage.clientWidth;height=stage.clientHeight;
   const scale=Math.min(devicePixelRatio,1.55,Math.sqrt(1280000/(width*height)));
   air.width=Math.round(width*scale);air.height=Math.round(height*scale);
   sky.setTransform(scale,0,0,scale,0,0);
   surface=null;
   const pixels=page.id==='invitation'?736:544;
   fields.width=wide?pixels:pixels*9/16;fields.height=wide?pixels*9/16:pixels;
   dirty=false;
 }
 window.addEventListener('resize',()=>dirty=true,{passive:true});
 function stop(){
   page=null;fields.remove();air.hidden=true;
 }
 function start(p){
   stop();loadAtlas();page=p;dirty=true;age=previous=0;slow=0;interval=1000/32;
   fields.style.opacity=0;air.style.opacity=0;
   p.image.append(fields);
   fields.style.mixBlendMode=p.id==='invitation'?'normal':'screen';
   air.hidden=!['haldi','invitation','sangeet','wedding'].includes(p.id);
 }
 function render(now){
   if(!page||!page.photo?.naturalWidth||now-previous<interval-1)return;
   const dt=previous?now-previous:0;previous=now;
   age+=Math.min(dt,90)*.001;
   if(dt>54&&++slow>4)interval=48;
   if(slow>9)interval=65;
   if(dirty)scale();
   const t=age,id=page.id,img=page.photo;
   if(id==='invitation'&&t<.53){air.style.opacity=0;return}
   const fade=clamp(t*1.55);
   field.clearRect(0,0,fields.width,fields.height);if(!air.hidden)sky.clearRect(0,0,width,height);
   if(id==='invitation'&&t<2.2)fields.style.opacity=clamp((t-1.15)*1.15);
   else if(t<1)fields.style.opacity=fade*(id==='bangles'?.82:.72);
   if(t<1.45)air.style.opacity=id==='invitation'?clamp((t-.53)*1.45):fade;
   if(id==='invitation'){if(t>1.15)pool(t,img)}
   else if(id==='sangeet'){celebration(t);lanterns(t)}
   else if(id==='wedding')vows(t);
   else relight(t,img,id);
   if(['haldi','invitation','wedding'].includes(id))shower(t,id);
 }
 return {start,render,stop};
}
