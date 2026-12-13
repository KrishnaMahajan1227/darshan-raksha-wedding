'use strict';
const world=$('.stage'),landing=$('.landing'),menu=$('#menu');
const scenes={
 invitation:['threshold','threshold-wide'],letter:['arrival-mobile','arrival-desktop'],
 date:['couple-mobile','couple-desktop'],couple:['venue-mobile','venue-desktop'],
 ...Object.fromEntries(events.map(e=>[e.id,[e.id,e.id+'-desktop']])),
 venue:['venue-mobile','venue-desktop']
};
const pages=sections.map((section,i)=>{
 const id=section.id,layer=document.createElement('div');
 layer.className='scene '+id;
 layer.innerHTML=`<div class="lens"><div class="image"><picture></picture></div></div>`;
 world.append(layer);
 return {i,section,id,layer,image:layer.querySelector('.image')};
});
function prepare(page){
 if(page.loaded)return page.loaded;
 const {id,layer}=page, [portraitFile,wideFile]=scenes[id];
 if(id==='couple')portrait();
 const picture=layer.querySelector('picture');
 const photo=new Image();
 page.photo=photo;
 photo.decoding='async';photo.alt='';photo.fetchPriority=page.i===0?'high':'auto';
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
     resolve();
   };
   photo.onerror=()=>{
     if(picture.querySelector('source')){
       picture.querySelector('source').remove();
       photo.src=asset('assets/'+portraitFile+'.webp');
     }else resolve();
   };
 });
 picture.append(photo);
 photo.src=asset('assets/'+portraitFile+'.webp');
 return page.loaded;
}

// A single clock owns the current chapter, its reveal and the optional continuous journey.
const flow=$('#flow');
let active=0, elapsed=0, auto=c.autoplay&&!reduced.matches, pending=null, switching=false;
let opened=false, frame=0, last=0, ticket=0, held=false, completeAt=0;
const atmosphere=createAtmosphere(world);
function state(){
 flow.classList.toggle('stopped',!auto);
 flow.setAttribute('aria-label',auto?'Pause automatic chapters':'Play automatic chapters');
 flow.hidden=active===pages.length-1;
}
function freeze(){
 cancelAnimationFrame(frame); frame=last=0;
 body.classList.add('paused');
}
function resume(){
 if(document.hidden||chapters.open)return;
 body.classList.remove('paused');
 if(!frame)frame=requestAnimationFrame(tickJourney);
}
function tickJourney(now){
 frame=0;
 const dt=last?Math.min(120,now-last):0; last=now;
 if(!held&&!switching)elapsed+=dt;
 if(!simple()&&opened)atmosphere.render(now);
 if(active===2&&elapsed>=540&&!drag&&!parchment.classList.contains('unrolled'))reveal();
 if(!switching&&!held){
   const ready=elapsed>=completeAt;
   const duration=1000*(c.timing[opened?pages[active].id:'doors']||9);
   if(ready&&pending!==null){
     const index=pending; pending=null;visit(index);
   }else if(ready&&auto&&elapsed>=duration){
     if(!opened)unveil();
     else if(active<pages.length-1){
       // Never leave unread content below the fold on a short display.
       if(!edge(1)||document.activeElement.matches('main a:focus-visible,main button:focus-visible')){
         auto=false;state();
       }else visit(active+1);
     }
   }
 }
 if(!frame&&!document.hidden&&!chapters.open&&(switching||pending!==null||elapsed<completeAt||
    (auto&&active<pages.length-1)||(!simple()&&opened&&active<pages.length-1)))frame=requestAnimationFrame(tickJourney);
}
function updateMotionMode(){
 body.classList.toggle('quiet',simple());
 if(simple()){auto=false;atmosphere.stop();completeAt=active===2?600:0}
 else if(opened)atmosphere.start(pages[active]);
 state();resume();
}
function show(index,focus=false){
 const old=pages[active],page=pages[index];
 old.section.hidden=true;
 old.section.classList.remove('here','leaving');
 old.layer.classList.remove('live');
 clearTimeout(old.cleanup);
 old.cleanup=setTimeout(()=>old.layer.classList.remove('developed','approach'),1100);
 clearTimeout(page.cleanup);
 page.layer.classList.remove('approach');
 old.layer.style.zIndex=1;
 active=index;
 elapsed=0;pending=null;switching=false;
 completeAt=simple()?0:({invitation:2450,letter:2360,date:2280,couple:1900,venue:2550}[page.id]||1960);
 if(page.id==='date'){
   finishDrag();
   parchment.classList.remove('unrolled');
   pull.setAttribute('aria-expanded','false');
   $('.paper').inert=true;
   if(simple())reveal();
 }
 if(page.id==='couple')portrait();
 page.section.hidden=false;
 page.section.classList.add('here');
 page.layer.style.zIndex=2;
 page.layer.classList.add('live','developed');
 body.dataset.view=page.id;
 prepare(page);
 if(index&&index+1<pages.length)prepare(pages[index+1]);
 scrollTo(0,0);
 if(focus){page.section.tabIndex=-1;page.section.focus({preventScroll:true})}
 if(opened&&!simple())atmosphere.start(page);else atmosphere.stop();
 state();resume();
}
function unveil(instant=false){
 if(opened)return;
 opened=true;
 body.classList.remove('returning');
 body.classList.toggle('instant',instant);
 body.classList.add('opened');
 cover.inert=true;landing.inert=false;
 if(document.activeElement===cover){landing.tabIndex=-1;landing.focus({preventScroll:true})}
 prepare(pages[1]);
 elapsed=0;completeAt=instant||simple()?0:2520;
 if(!instant&&!simple())atmosphere.start(pages[0]);
 resume();
}
function reset(){
 ++ticket;
 opened=false;
 body.classList.remove('opened','instant');
 body.classList.add('returning');
 cover.inert=false;landing.inert=true;
 finishDrag();parchment.classList.remove('unrolled');pull.setAttribute('aria-expanded','false');
 $('.paper').inert=true;
 show(0);cover.focus({preventScroll:true});
 restartSound();
 try{history.replaceState(null,'',location.href.split('#')[0])}catch{}
}
const wait=ms=>new Promise(r=>setTimeout(r,ms));
async function visit(index,focus=false){
 if(!pages[index])return;
 if(chapters.open)chapters.close();
 pending=null;
 if(index===0){reset();return}
 if(index===active&&!switching){elapsed=0;resume();return}
 const token=++ticket;
 if(!opened)unveil(true);
 switching=true;
 const old=pages[active], page=pages[index];
 await Promise.race([prepare(page),wait(720)]);
 if(token!==ticket)return;
 const entering=old.i===0&&index===1;
 old.section.classList.add('leaving');
 if(entering)old.layer.classList.add('approach');
 if(!simple())await wait(entering?620:285);
 if(token!==ticket)return;
 show(index,focus||old.section.contains(document.activeElement));
}
function step(dir){
 if(switching||chapters.open)return;
 if(!opened){if(dir>0)unveil();return}
 const index=Math.max(0,active+dir);
 if(!pages[index])return;
 if(elapsed<completeAt){pending=index;resume();return}
 visit(index);
}
cover.onclick=()=>unveil();
flow.onclick=()=>{
 auto=!auto;pending=null;
 if(auto&&elapsed>completeAt)elapsed=completeAt;
 state();resume();
};
menu.onclick=()=>{
 pending=null;
 [...$('nav').children].forEach((el,i)=>{
   if(active===i)el.setAttribute('aria-current','location');else el.removeAttribute('aria-current');
 });
 chapters.showModal();freeze();
};
chapters.onclose=resume;
chapters.onclick=e=>{if(e.target===chapters||e.target.closest('.close'))chapters.close()};
$('#replay').onclick=()=>visit(0,true);
document.addEventListener('click',e=>{
 const a=e.target.closest('a[href^="#"]');
 if(a&&!e.ctrlKey&&!e.metaKey){
   const index=sections.findIndex(s=>'#'+s.id===a.hash);
   if(index>=0){e.preventDefault();visit(index,true)}
 }else if(e.target.closest('[data-save],.action')){
   auto=false;state();
 }
});
const edge=dir=>dir<0?scrollY<=2:scrollY+innerHeight>=document.documentElement.scrollHeight-3;
let start, wheelEnd=0,total=0,spent=false;
window.addEventListener('touchstart',e=>{
 held=true;
 start=e.touches.length===1&&!chapters.open&&!e.target.closest('#pull,header')?
 {x:e.touches[0].clientX,y:e.touches[0].clientY,up:edge(1),down:edge(-1)}:null;
},{passive:true});
window.addEventListener('touchcancel',()=>{start=null;held=false},{passive:true});
window.addEventListener('touchend',e=>{
 held=false;
 if(!start||chapters.open)return;
 const t=e.changedTouches[0],d=start.y-t.clientY;
 if(Math.abs(d)>Math.max(42,Math.abs(t.clientX-start.x))&&(d>0?start.up:start.down))step(Math.sign(d));
 start=null;
},{passive:true});
window.addEventListener('wheel',e=>{
 if(chapters.open||e.ctrlKey||!e.deltaY)return;
 const now=performance.now();
 if(now-wheelEnd>170){spent=false;total=0}
 wheelEnd=now;
 if(!edge(e.deltaY)){spent=true;return}
 if(spent)return;
 total+=e.deltaY*(e.deltaMode?20:1);
 if(Math.abs(total)>35){spent=true;step(Math.sign(total))}
},{passive:true});
document.addEventListener('keydown',e=>{
 if(chapters.open||e.repeat||e.altKey||e.metaKey||e.ctrlKey)return;
 const dir=({ArrowDown:1,PageDown:1,ArrowUp:-1,PageUp:-1,ArrowRight:1,ArrowLeft:-1})[e.key];
 if(e.key==='Home'){e.preventDefault();visit(0)}
 if(e.key===' '&&!e.target.closest('button,a')){e.preventDefault();flow.click()}
 if(dir&&edge(dir)){e.preventDefault();step(dir)}
});
document.onvisibilitychange=()=>{held=false;if(document.hidden)freeze();else resume()};
reduced.addEventListener('change',updateMotionMode);
pages.forEach(p=>p.section.hidden=true);
const initial=pages.findIndex(p=>'#'+p.id===location.hash);
body.classList.remove('warming');
body.classList.toggle('quiet',simple());
show(0);
if(initial>0){auto=false;visit(initial)}
