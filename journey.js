'use strict';
const world=$('.stage'),landing=$('.landing');
const scenes={
 invitation:['walk','walk-wide'],letter:['veranda',null],
 date:['veranda',null],couple:[null,null],
 ...Object.fromEntries(events.map(e=>[e.id,[e.id,null]])),
 venue:['dusk',null]
};
const pages=sections.map((section,i)=>{
 const id=section.id,layer=document.createElement('div');
 layer.className='scene '+id;
 layer.innerHTML=`<div class="lens"><div class="image"><picture></picture></div></div>`;
 if(events.some(e=>e.id===id)||id==='venue'){
   if(id!=='venue')layer.classList.add('painting');
   const plate=document.createElement('div');
   plate.className='plate';
   const picture=layer.querySelector('picture');
   picture.replaceWith(plate);plate.append(picture);
 }
 if(i===0)layer.classList.add('walk');
 world.append(layer);
 return {i,section,id,layer,image:layer.querySelector('.image')};
});
function prepare(page){
 if(page.loaded)return page.loaded;
 const {id,layer}=page, [portraitFile,wideFile]=scenes[id];
 const picture=layer.querySelector('picture');
 const photo=new Image();
 page.photo=photo;
 photo.decoding='async';photo.alt='';photo.fetchPriority=page.i===0?'auto':'low';
 if(wideFile){
   const source=document.createElement('source');
   source.media='(orientation: landscape)';
   source.srcset=asset('assets/'+wideFile+'.webp');
   picture.append(source);
 }
 page.loaded=new Promise(resolve=>{
   photo.onload=async()=>{
     try{await photo.decode()}catch{}
     if(photo.naturalWidth)layer.classList.add('ready');
     // Assemble the next scene while its photo is offscreen.
     if(page.i!==active)atmosphere.warm(page);
     resolve();
   };
   photo.onerror=()=>{
     if(picture.querySelector('source')){
       picture.querySelector('source').remove();
       photo.src=asset('assets/'+portraitFile+'.webp');
     }else{
       photo.hidden=true;
       // Leave the embedded, matching courtyard study on screen on a failed connection.
       resolve();
     }
   };
 });
 picture.append(photo);
 if(id==='couple'){
   photo.style.objectPosition=c.position;
   const failed=photo.onerror;
   photo.onerror=()=>{photo.onerror=failed;photo.src=asset('assets/swing.webp')};
   photo.src=asset(c.photo||'assets/swing.webp');
 }else photo.src=asset('assets/'+portraitFile+'.webp');
 return page.loaded;
}

// A single clock owns the current chapter, its reveal and the optional continuous journey.
const flow=$('#flow');
let active=0, elapsed=0, auto=c.autoplay&&!reduced.matches, pending=null, switching=false;
let opened=false, frame=0, last=0, ticket=0, held=false, completeAt=0;
const atmosphere=createAtmosphere();
const veil=$(".honey");
const firstPainting=$('.swing-view img');
// The swing, lettering and courtyard have distinct readiness gates.
// Never begin a crossfade into a picture the browser is still decoding.
let coverReady=false,enterRequested=false,courtyardReady=false;
function settle(el){
 if(!el.complete)return new Promise(resolve=>{
   el.addEventListener('load',resolve,{once:true});
   el.addEventListener('error',resolve,{once:true});
 }).then(()=>settle(el));
 if(!el.naturalWidth){el.hidden=true;return Promise.resolve()}
 return el.decode?el.decode().catch(()=>{}):Promise.resolve();
}
function startOverture(){
 const hero=settle(firstPainting).then(()=>{
   if(firstPainting.naturalWidth)body.classList.add('focused');
 });
 const type=document.fonts?Promise.allSettled([
   document.fonts.load('50px Script'),document.fonts.load('italic 20px Book')
 ]):Promise.resolve();
 // If offline or stalled, keep the inline low-resolution artwork available.
 Promise.race([Promise.all([hero,type]),wait(3500)]).then(()=>{
   requestAnimationFrame(()=>{
     coverReady=true;
     body.classList.remove('binding');
     if(opened)return;
     elapsed=0;last=performance.now();
     assessMotion();resume();
   });
 });
 Promise.race([prepare(pages[0]),wait(11500)]).then(()=>{
   // The next two frames let the browser paint behind the cover.
   requestAnimationFrame(()=>requestAnimationFrame(()=>{
     courtyardReady=true;
     // Build the registered lighting in advance, without starting its animation.
     if(!opened)atmosphere.warm(pages[0]);
     if(!opened){account();resume()}
   }));
 });
}
function state(){
 flow.classList.toggle('stopped',!auto);
 flow.setAttribute('aria-label',auto?'Pause automatic chapters':'Play automatic chapters');
 flow.hidden=active===pages.length-1&&edge(1);
}
// Only long sections scroll. The same clock gives each passage time on screen.
// Measurements happen after the type and the entrance animations settle.
let passageFrame=0, stops=null;
function scrollArea(){
 const page=sections[active];
 return page.matches('#invitation,#couple,.event,#venue')?page:document.scrollingElement;
}
function edge(dir){
 const area=scrollArea();
 return dir<0?area.scrollTop<=2:area.scrollTop+area.clientHeight>=area.scrollHeight-3;
}
function stopReading(){
 cancelAnimationFrame(passageFrame);passageFrame=0;
}
function composeStops(duration){
 const area=scrollArea(), end=area.scrollHeight-area.clientHeight;
 const top=parseFloat(getComputedStyle(area).paddingTop)||0;
 const usable=area.clientHeight-top;
 const remaining=end-area.scrollTop;
 if(area===document.scrollingElement||remaining<=3||usable<50)return [];
 const start=area.scrollTop;
 const anchors=[...area.querySelectorAll('.vows,.guests,footer,p,.actions')].map(node=>
   node.getBoundingClientRect().top-area.getBoundingClientRect().top+start-top-5
 ).sort((a,b)=>a-b);
 const targets=[];
 let position=start;
 while(end-position>usable*.88){
   const candidates=anchors.filter(y=>y>position+usable*.5&&y<=position+usable*.88);
   position=candidates.length?candidates[candidates.length-1]:position+usable*.79;
   targets.push(position);
 }
 if(targets.length&&end-position<usable*.17&&end-(targets.at(-2)??start)<usable*.96)targets.pop();
 targets.push(end);
 const from=Math.max(0,elapsed-2700);
 const span=Math.max(3000,duration-from);
 return targets.map((y,i)=>({y,at:from+span*(i+1)/(targets.length+1)}));
}
function turnWords(area,y){
 stopReading();
 if(simple()){area.scrollTop=y;return}
 const initial=area.scrollTop;
 const start=performance.now(),ms=Math.min(1400,570+Math.abs(initial-y)*1.85);
 function move(now){
   if(held||switching||document.hidden||!auto||area!==scrollArea())return;
   const x=Math.min(1,(now-start)/ms);
   area.scrollTop=initial+(y-initial)*x*x*(3-2*x);
   if(x<1)passageFrame=requestAnimationFrame(move);
   else{passageFrame=0;state()}
 }
 passageFrame=requestAnimationFrame(move);
}
function manualScroll(){
 stopReading();stops=null;
 if(auto){auto=false;state();schedule()}
}
function canContinue(){
 return opened&&auto&&pending===null&&scrollArea()!==document.scrollingElement;
}
window.addEventListener('resize',()=>{
 stops=null;stopReading();
 if(!switching&&coverReady){account();state();schedule()}
},{passive:true});
sections[sections.length-1].addEventListener('scroll',()=>{
 if(active===pages.length-1)state();
},{passive:true});
// Short deadlines keep static chapters idle between reveals.
function account(){
 const now=performance.now();
 if(last&&!held&&!switching&&!body.classList.contains('paused'))elapsed+=now-last;
 last=now;
}
function freeze(){
 account();stopReading();stops=null;clearTimeout(frame);frame=last=0;
 body.classList.add('paused');
}
function resume(){
 if(document.hidden)return;
 body.classList.remove('paused');
 if(!last)last=performance.now();
 schedule();
}
function schedule(){
 clearTimeout(frame);frame=0;
 if(held||switching||document.hidden)return;
 const duration=1000*(c.timing[opened?pages[active].id:'opening']||9);
 if(!opened&&(!coverReady||!courtyardReady))return;
 let deadline=!opened&&enterRequested?completeAt:pending!==null?completeAt:auto&&active<pages.length-1?Math.max(completeAt,duration):Infinity;
 if(active===2&&!parchment.classList.contains('unrolled')&&!drag)deadline=Math.min(deadline,490);
 if(canContinue()){
   const next=stops===null?2850:stops[0]?.at;
   if(next!==undefined)deadline=Math.min(deadline,next);
 }
 if(isFinite(deadline))frame=setTimeout(advance,Math.max(1,deadline-elapsed));
}
function advance(){
 account();
 if(held||switching||document.hidden)return;
 if(active===2&&elapsed>=489&&!drag&&!parchment.classList.contains('unrolled'))reveal();
 const duration=1000*(c.timing[opened?pages[active].id:'opening']||9);
 if(!opened&&enterRequested&&elapsed>=completeAt){unveil();return}
 if(elapsed>=completeAt&&pending!==null){
   const index=pending;pending=null;visit(index,true);return;
 }
 if(canContinue()&&elapsed>=2849){
   if(document.activeElement.matches('main a:focus-visible,main button:focus-visible')){
     manualScroll();return;
   }
   if(stops===null)stops=composeStops(duration);
   if(stops.length&&elapsed>=stops[0].at){
     turnWords(scrollArea(),stops.shift().y);schedule();return;
   }
 }
 if(auto&&elapsed>=Math.max(completeAt,duration)){
   if(!opened){unveil();return}
   if(active<pages.length-1){
     if(!edge(1)||document.activeElement.matches('main a:focus-visible,main button:focus-visible')){
       auto=false;state();
     }else{visit(active+1);return}
   }
 }
 schedule();
}
function updateMotionMode(){
 body.classList.toggle('quiet',simple());
 if(simple()){stopReading();stops=null;auto=false;atmosphere.stop();completeAt=active===2?600:0}
 else atmosphere.start(opened?pages[active]:null)
 state();resume();
}
function show(index,focus=false){
 stopReading();stops=null;
 const old=pages[active],page=pages[index];
 old.section.hidden=true;
 old.section.classList.remove('here','leaving');
 old.layer.classList.remove('live');
 clearTimeout(old.cleanup);
 old.cleanup=setTimeout(()=>old.layer.classList.remove('developed','approach'),1250);
 clearTimeout(page.cleanup);
 page.layer.classList.remove('approach');
 old.layer.style.zIndex=1;
 active=index;
 elapsed=0;last=performance.now();pending=null;switching=false;
 completeAt=simple()?0:!opened?2210:({invitation:3600,letter:2300,date:2020,couple:2100,venue:2360,wedding:2540,haldi:2520,mehendi:2630,bangles:2620,sangeet:2630}[page.id]||1940);
 page.section.hidden=false;
 page.section.scrollTop=0;
 if(page.id==='date'){
   finishDrag();
   parchment.classList.remove('unrolled');
   pull.setAttribute('aria-expanded','false');
   $('.paper').inert=true;
   if(simple())reveal();
 }
 page.section.classList.add('here');
 page.layer.style.zIndex=2;
 page.layer.classList.add('live','developed');
 body.dataset.view=page.id;
 prepare(page);
 if(index>0&&index+1<pages.length){
   setTimeout(()=>{if(index===active)prepare(pages[index+1])},pages[index+1].layer.classList.contains('painting')||page.id==='date'?1310:2450);
 }
 scrollTo(0,0);
 if(focus){page.section.tabIndex=-1;page.section.focus({preventScroll:true})}
 if(!simple())atmosphere.start(opened?page:null);else atmosphere.stop();
 if(index!==2)clearTimeout(clockTimeout);
 state();resume();
}
// Short sample during the cover lettering. Slow displays retain the scene
// and soft light but budget fewer particles and large moving surfaces.
function assessMotion(){
 if(simple()||document.hidden||body.classList.contains('economy'))return;
 let first,previous,late=0,frames=0;
 function sample(time){
   if(document.hidden||opened)return;
   first??=time;
   if(previous!==undefined){frames++;if(time-previous>35)late++}
   previous=time;
   if(time-first<940){requestAnimationFrame(sample);return}
   if(frames<21||late>frames*.34)body.classList.add('economy');
 }
 requestAnimationFrame(sample);
}
function requestEntry(){
 if(opened)return;
 account();
 if(coverReady&&courtyardReady&&(simple()||elapsed>=completeAt)){unveil();return}
 enterRequested=true;resume();
}
function unveil(instant=false){
 if(opened)return;
 opened=true;enterRequested=false;stops=null;
 body.classList.remove('returning');
 body.classList.toggle('instant',instant);
 body.classList.add('opened');
 if(!instant&&!simple())veil.className='honey orchard';
 cover.inert=true;landing.inert=false;
 if(document.activeElement===cover){landing.tabIndex=-1;landing.focus({preventScroll:true})}
 if(!instant)setTimeout(()=>{if(opened&&active===0)prepare(pages[1])},1730);
 elapsed=0;last=performance.now();completeAt=instant||simple()?0:3600;
 if(!instant&&!simple()){atmosphere.start(pages[0]);atmosphere.breeze(1)}
 resume();
}
function reset(){
 ++ticket;
 veil.className='honey';
 const entry=pages[0].layer;
 entry.querySelectorAll('.illumination,.air').forEach(n=>n.remove());
 delete entry.dataset.lit;
 opened=false;enterRequested=false;
 body.classList.remove('opened','instant');
 body.classList.add('returning');
 cover.inert=false;landing.inert=true;auto=c.autoplay&&!reduced.matches;
 finishDrag();parchment.classList.remove('unrolled');pull.setAttribute('aria-expanded','false');
 $('.paper').inert=true;
 show(0);
 for(const a of firstPainting.getAnimations())if(a.animationName==='turnToLight')a.currentTime=0;
 cover.focus({preventScroll:true});
 restartSound();
 try{history.replaceState(null,'',location.href.split('#')[0])}catch{}
}
const wait=ms=>new Promise(r=>setTimeout(r,ms));
async function visit(index,focus=false){
 if(!pages[index])return;
 pending=null;stopReading();stops=null;
 if(index===0){reset();return}
 if(index===active&&!switching){elapsed=0;last=performance.now();resume();return}
 const token=++ticket;
 switching=true;
 const old=pages[active], page=pages[index];
 await Promise.race([prepare(page),wait(index===1?8500:page.id==='date'?2400:6500)]);
 if(token!==ticket)return;
 // Direct links from the swing go directly to the requested page.
 const direct=!opened;
 if(direct)unveil(true);
 const entering=!direct&&old.i===0&&index===1;
 old.section.classList.add('leaving');
 if(entering&&!simple()){
   old.layer.classList.add('approach');
   veil.className='honey corridor';
   atmosphere.breeze(-1);
 }
 if(!simple()&&!direct)await wait(entering?805:200);
 if(token!==ticket)return;
 show(index,focus||old.section.contains(document.activeElement));
}
function step(dir){
 account();
 if(switching)return;
 if(!opened){if(dir>0)requestEntry();return}
 if(active===0&&dir<0){reset();return}
 const index=Math.max(0,active+dir);
 if(!pages[index])return;
 if(elapsed<completeAt){
   pending=index;
   if(index>0)prepare(pages[index]);
   resume();return
 }
 visit(index);
}
cover.onclick=requestEntry;
flow.onclick=()=>{
 account();
 stopReading();stops=null;
 auto=!auto;pending=null;enterRequested=false;
 if(auto&&elapsed>completeAt)elapsed=completeAt;
 state();resume();
};
document.addEventListener('click',e=>{
 const a=e.target.closest('a[href^="#"]');
 if(a&&!e.ctrlKey&&!e.metaKey){
   const index=sections.findIndex(s=>'#'+s.id===a.hash);
   if(index>=0){e.preventDefault();visit(index,true)}
 }else if(e.target.closest('[data-save],.action,#copy,#share')){
   manualScroll();
 }
});

let start, wheelEnd=0,total=0,spent=false;
window.addEventListener('touchstart',e=>{
 account();held=true;clearTimeout(frame);
 if(passageFrame){stopReading();stops=null}
 start=e.touches.length===1&&!e.target.closest('#pull,header')?
 {x:e.touches[0].clientX,y:e.touches[0].clientY,up:edge(1),down:edge(-1)}:null;
},{passive:true});
window.addEventListener('touchcancel',()=>{start=null;held=false;last=performance.now();resume()},{passive:true});
window.addEventListener('touchend',e=>{
 held=false;last=performance.now();resume();
 if(!start)return;
 const t=e.changedTouches[0],d=start.y-t.clientY;
 if(Math.abs(d)>Math.max(12,Math.abs(t.clientX-start.x))){
   if(!(d>0?start.up:start.down))manualScroll();
   else if(Math.abs(d)>42)step(Math.sign(d));
 }
 start=null;
},{passive:true});
window.addEventListener('wheel',e=>{
 if(e.ctrlKey||!e.deltaY)return;
 const now=performance.now();
 if(now-wheelEnd>170){spent=false;total=0}
 wheelEnd=now;
 if(spent)return;
 if(!edge(e.deltaY)){spent=true;manualScroll();return}
 total+=e.deltaY*(e.deltaMode?20:1);
 if(Math.abs(total)>35){spent=true;step(Math.sign(total))}
},{passive:true});
document.addEventListener('keydown',e=>{
 if(e.repeat||e.altKey||e.metaKey||e.ctrlKey)return;
 const dir=({ArrowDown:1,PageDown:1,ArrowUp:-1,PageUp:-1,ArrowRight:1,ArrowLeft:-1})[e.key];
 if(e.key==='Home'){e.preventDefault();visit(0)}
 if(e.key===' '&&!e.target.closest('button,a')){e.preventDefault();flow.click()}
 if(dir){
   e.preventDefault();
   if(edge(dir))step(dir);
   else{
     manualScroll();
     const area=scrollArea();
     const visible=area.clientHeight-(parseFloat(getComputedStyle(area).paddingTop)||0);
     area.scrollBy({top:dir*visible*.78,behavior:simple()?'instant':'smooth'});
   }
 }
});
document.onvisibilitychange=()=>{held=false;if(document.hidden)freeze();else resume()};
reduced.addEventListener('change',updateMotionMode);
pages.forEach(p=>p.section.hidden=true);
const initial=pages.findIndex(p=>'#'+p.id===location.hash);
body.classList.remove('warming');
body.classList.toggle('quiet',simple());
show(0);
startOverture();
if(initial>0){auto=false;visit(initial)}
// A guest may open a direct link while this same tab is already showing another scene.
window.addEventListener('hashchange',()=>{
 const target=location.hash?pages.findIndex(p=>'#'+p.id===location.hash):0;
 if(target<0)return;
 if(target>0){auto=false;state()}
 visit(target,true);
});
