'use strict';
const world=$('.stage'),landing=$('.landing'),menu=$('#menu');
const scenes={
 invitation:['threshold','threshold-wide'],letter:['arrival-mobile','arrival-desktop'],
 date:['couple-mobile','couple-desktop'],couple:['venue-mobile','venue-desktop'],
 haldi:['haldi'],mehendi:['mehendi'],bangles:['bangles'],sangeet:['sangeet'],wedding:['wedding'],
 venue:['venue-mobile','venue-desktop']
};
const pages=sections.map((section,i)=>{
 const id=section.id,layer=document.createElement('div');
 layer.className='scene '+id;
 layer.innerHTML=`<div class="lens"><div class="image"><picture></picture>${lights(id)}</div></div>`;
 world.append(layer);
 const copy=section.querySelector('.content');
 return {i,section,id,layer,lens:layer.firstElementChild,copy,prev:null};
});
function prepare(page){
 if(page.loaded)return page.loaded;
 const {id,layer}=page, [portraitFile,wideFile]=scenes[id];
 if(id==='couple')portrait();
 const picture=layer.querySelector('picture');
 const photo=new Image();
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
     if(photo.naturalWidth){layer.classList.add('ready');resolve()}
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

// Only one chapter participates in layout. Tall chapters retain native scroll.
let active=-1, busy=false, pending=0, timer, key=0;
const turn=$('.turn'),forward=$('#forward');
function lock(ms){
 clearTimeout(timer);
 busy=true;
 timer=setTimeout(()=>{
   busy=false;
   const direction=pending;
   pending=0;
   if(direction)step(direction);
 },simple()?0:ms);
}
function show(index,focus=true){
 const page=pages[index];
 if(!page)return;
 const old=pages[active];
 active=index;
 if(old){
   old.section.hidden=true;
   old.section.querySelector('.offering')?.remove();
   old.section.classList.remove('here');
   old.layer.classList.remove('live');
 }
 page.section.hidden=false;
 page.section.classList.add('here');
 page.layer.classList.add('live');
 body.dataset.view=page.id;
 turn.hidden=!index||index===pages.length-1;
 forward.textContent=(pages[index+1]?.section.dataset.name||'')+'  ↓';
 prepare(page);
 if(index)prepare(pages[index+1]||page);
 scrollTo(0,0);
 if(focus){page.section.tabIndex=-1;page.section.focus({preventScroll:true})}
 try{history.replaceState(null,'',location.href.split('#')[0]+(index?'#'+page.id:''))}catch{}
 lock(index?970:0);
}
function unveil(skipMotion=false){
 if(cover.inert)return;
 body.classList.remove('returning');
 body.classList.toggle('instant',skipMotion);
 body.classList.add('opened');
 cover.inert=true;landing.inert=false;
 landing.tabIndex=-1;landing.focus({preventScroll:true});
 prepare(pages[1]);
 lock(skipMotion?0:1660);
}
function reset(){
 pending=0;
 body.classList.remove('opened','instant');
 body.classList.add('returning');
 cover.inert=false;landing.inert=true;
 finishDrag();
 parchment.classList.remove('unrolled');pull.setAttribute('aria-expanded','false');
 $('.paper').inert=true;
 show(0,false);cover.focus({preventScroll:true});
 restartSound();
}
function visit(index){
 if(chapters.open)chapters.close();
 pending=0;
 const token=++key;
 if(index===0)return reset();
 if(!cover.inert)unveil(true);
 const page=pages[index];
 busy=true;clearTimeout(timer);
 Promise.race([prepare(page),new Promise(r=>setTimeout(r,350))]).then(()=>{
   if(token===key)show(index);
 });
}
function step(dir){
 if(busy){pending=dir;return}
 if(active===0&&!cover.inert){if(dir>0)unveil();return}
 if(active===0&&dir<0){visit(0);return}
 if(active===2&&dir>0&&!parchment.classList.contains('unrolled')){reveal();return}
 if(pages[active+dir])visit(active+dir);
}
cover.onclick=()=>unveil();
skip.onclick=()=>unveil(true);
$('#back').onclick=()=>step(-1);
forward.onclick=()=>step(1);
menu.onclick=()=>{
 [...$('nav').children].forEach((el,i)=>i===active?el.setAttribute('aria-current','location'):el.removeAttribute('aria-current'));
 chapters.showModal();
};
chapters.onclick=e=>{if(e.target===chapters||e.target.closest('.close'))chapters.close()};
$('#replay').onclick=()=>visit(0);
document.addEventListener('click',e=>{
 const a=e.target.closest('a[href^="#"]');
 if(!a||e.ctrlKey||e.metaKey)return;
 const index=sections.findIndex(s=>'#'+s.id===a.hash);
 if(index<0)return;
 e.preventDefault();
 if(a.id==='begin')step(1);else visit(index);
});
const edge=dir=>dir<0?scrollY<=2:scrollY+innerHeight>=document.documentElement.scrollHeight-3;
let start, wheelEnd=0,total=0,spent=false;
window.addEventListener('touchstart',e=>{
 start=e.touches.length===1&&!chapters.open&&!e.target.closest('#pull')?
 {x:e.touches[0].clientX,y:e.touches[0].clientY,up:edge(1),down:edge(-1)}:null;
},{passive:true});
window.addEventListener('touchend',e=>{
 if(!start||chapters.open)return;
 const t=e.changedTouches[0],d=start.y-t.clientY;
 if(Math.abs(d)>Math.max(48,Math.abs(t.clientX-start.x))&&(d>0?start.up:start.down))step(Math.sign(d));
 start=null;
},{passive:true});
window.addEventListener('wheel',e=>{
 if(chapters.open||e.ctrlKey||!e.deltaY)return;
 const now=performance.now();
 if(now-wheelEnd>175){spent=false;total=0}
 wheelEnd=now;
 if(!edge(e.deltaY)){spent=true;return}
 if(spent||busy)return;
 total+=e.deltaY*(e.deltaMode?20:1);
 if(Math.abs(total)>36){spent=true;step(Math.sign(total))}
},{passive:true});
document.addEventListener('keydown',e=>{
 if(chapters.open||e.repeat||e.altKey||e.metaKey||e.ctrlKey)return;
 const dir=({ArrowDown:1,PageDown:1,ArrowUp:-1,PageUp:-1})[e.key];
 if(e.key==='Home'){e.preventDefault();visit(0)}
 if(dir&&edge(dir)){e.preventDefault();step(dir)}
});
function mode(){body.classList.toggle('quiet',simple())}
reduced.addEventListener('change',mode);mode();
document.onvisibilitychange=()=>body.classList.toggle('paused',document.hidden);
pages.forEach(p=>p.section.hidden=true);
const initial=pages.findIndex(p=>'#'+p.id===location.hash);
body.classList.remove('warming');
show(0,false);
if(initial>0)visit(initial);
const gestures=['Scatter petals','Trace henna','Bring bangles together','Light the courtyard','Light a diya'];
events.forEach((event,i)=>{
 const section=document.getElementById(event.id);
 const button=document.createElement('button');
 button.className='bless';
 button.textContent=gestures[i];
 section.append(button);
 let clear;
 function playArt(){
   clearTimeout(clear);
   section.querySelector('.offering')?.remove();
   section.insertAdjacentHTML('beforeend',ritualArt(event.id));
   clear=setTimeout(()=>section.querySelector('.offering')?.remove(),3000);
 }
 button.onclick=playArt;
 section.querySelector('.ritual').onclick=playArt;
});
