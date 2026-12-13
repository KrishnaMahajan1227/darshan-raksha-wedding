'use strict';
// The flow is ordinary document scrolling. Two neighbouring pictures share a stationary stage.
// The distance between their chapter boundaries drives the same dissolve in either direction.
const world=$('.stage'),landing=$('.landing'),menu=$('#menu');
const clamp=v=>Math.max(0,Math.min(1,v));
const blend=v=>{v=clamp(v);return v*v*(3-2*v)};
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
const easeOut=[.145,.21,.19,.19,.16,.2,.175,.175,.14,.17];
const motion=[
 [0,0, .108],[0,.028,.05],[0,-.019,.055],[-.014,0,.04],
 [.026,.013,.04],[-.023,.019,.042],[.015,-.023,.035],
 [0,.032,.047],[0,-.019,.057],[.02,0,.035]
];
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

let frame=0,dirty=true,height=1,active=-1,away=false;
function schedule(){if(!frame)frame=requestAnimationFrame(render)}
function invalidate(){dirty=true;schedule()}
function measure(){
 height=intro.offsetHeight;
 for(const p of pages){
   const box=p.section.getBoundingClientRect();
   p.top=box.top+scrollY;
   p.bottom=box.bottom+scrollY;
   p.prev=null;
 }
 dirty=false;
}
function render(){
 frame=0;
 if(dirty)measure();
 const y=Math.max(0,scrollY),quiet=simple(),half=y+.5*height;
 let selected=0;
 for(const p of pages){
   const delta=y<p.top?(y-p.top)/height:Math.max(0,(y+height-p.bottom)/height);
   const d=Math.max(-1,Math.min(1,delta)),distance=Math.abs(d);
   if(half>=p.top)selected=p.i;
   if(p.prev===d)continue;
   p.prev=d;
   const live=distance<.93;
   const {id,layer,section,copy}=p;
   if(live&&!p.loaded&&p.i>0)prepare(p);
   if(quiet){
     layer.style.cssText='';p.lens.style.cssText='';copy.style.cssText='';
     section.classList.toggle('here',distance<.5);
     continue;
   }
   if(distance===1){
     layer.style.visibility='hidden';
     layer.classList.remove('live');section.classList.remove('here');
     copy.style.cssText='opacity:0;pointer-events:none';
     continue;
   }
   const arrive=blend((d+.75)/.50);
   layer.style.visibility=live?'visible':'hidden';
   layer.classList.toggle('live',distance<.69);
   layer.style.opacity=arrive.toFixed(4);
   if(live){
     const [dx,dy,depth]=motion[p.i];
     const z=1+depth*(.55+d*.5);
     p.lens.style.transform=`translate3d(${(dx*d*100).toFixed(3)}%,${(dy*d*100).toFixed(3)}%,0) scale(${z.toFixed(4)})`;
   }
   const start=easeOut[p.i]+.07,alpha=1-blend((distance-start)/(.50-start));
   section.classList.toggle('here',distance<.29);
   copy.style.opacity=alpha.toFixed(4);
   copy.style.pointerEvents=alpha>.35?'auto':'none';
   const travel=d*height*(id==='letter'?.68:id==='mehendi'?.73:id==='wedding'?.86:.8);
   const lateral=d*(id==='haldi'?9:id==='sangeet'?-9:0);
   const roll=id==='letter'?-d*14:0;
   const scale=id==='couple'||id==='bangles'?1-distance*.1:1;
   copy.style.transform=`translate3d(${lateral}%,${travel.toFixed(2)}px,0) perspective(1300px) rotateX(${roll}deg) scale(${scale})`;
 }
 if(active!==selected){
   active=selected;
   body.dataset.view=pages[active].id;
 }
}
function motionMode(){
 const quiet=simple();
 body.classList.toggle('quiet',quiet);
 for(const p of pages)(quiet?p.section:world).append(p.layer);
 invalidate();
}
const nextToView=new IntersectionObserver(changes=>{
 for(const change of changes)if(change.isIntersecting){
   const p=pages.find(p=>p.section===change.target);
   prepare(p);nextToView.unobserve(change.target);
 }
},{rootMargin:'80% 0px'});
const sizeChanged=new ResizeObserver(invalidate);
pages.forEach(p=>{if(p.i>1)nextToView.observe(p.section);sizeChanged.observe(p.section)});
window.addEventListener('resize',invalidate,{passive:true});
reduced.addEventListener('change',motionMode);
document.addEventListener('visibilitychange',()=>body.classList.toggle('paused',document.hidden));
// Reuse the browser's preload. A tap can start the second scene sooner on a slow line.
function beyondCover(){
 if(!body.classList.contains('warming'))return;
 body.classList.remove('warming');
 prepare(pages[0]);
}
const requestedCover=[...document.querySelectorAll('link[rel=preload]')].find(l=>l.as==='image'&&matchMedia(l.media).matches);
if(requestedCover){
 const coverArt=new Image();
 coverArt.onload=coverArt.onerror=beyondCover;
 coverArt.src=requestedCover.href;
}else beyondCover();
motionMode();
document.fonts.ready.then(invalidate);

function unveil(instant=false,focus=true){
 if(cover.inert)return;
 beyondCover();
 prepare(pages[1]);
 body.classList.remove('returning');
 body.classList.toggle('instant',instant);
 body.classList.add('opened');
 cover.inert=true;landing.inert=false;
 if(focus){landing.tabIndex=-1;landing.focus({preventScroll:true})}
}
cover.onclick=()=>unveil();
skip.onclick=()=>unveil(true);
function address(id){
 try{history.replaceState(null,'',location.href.split('#')[0]+(id?'#'+id:''))}catch{}
}
function replay(focus=false){
 away=false;address('');
 body.classList.toggle('returning',!focus);
 body.classList.remove('instant','opened');
 cover.inert=false;landing.inert=true;
 finishDrag();
 parchment.classList.remove('unrolled');pull.setAttribute('aria-expanded','false');
 $('.paper').inert=true;
 for(const p of pages){p.prev=null;p.section.classList.remove('here')}
 if(focus)cover.focus({preventScroll:true});
 restartSound();schedule();
}
window.addEventListener('scroll',()=>{
 if(scrollY>height*.12&&!cover.inert)unveil(true,false);
 if(scrollY>height*.32)away=true;
 if(scrollY<3&&away)replay();
 schedule();
},{passive:true});

menu.onclick=()=>{
 [...$('nav').children].forEach((el,i)=>{
   if(active===i)el.setAttribute('aria-current','location');else el.removeAttribute('aria-current');
 });
 chapters.showModal();
};
chapters.onclick=e=>{if(e.target===chapters||e.target.closest('.close'))chapters.close()};
let navigation=0;
function visit(p){
 const ticket=++navigation;
 if(chapters.open)chapters.close();
 const home=p.i===0;
 const arrive=()=>{
   if(ticket!==navigation)return;
   address(home?'':p.id);
   if(home)replay(true);
   else{
     away=true;unveil(true,false);
     p.section.tabIndex=-1;p.section.focus({preventScroll:true});
   }
   p.section.scrollIntoView({block:'start',behavior:'instant'});
   render();
 };
 const distance=Math.abs(p.section.getBoundingClientRect().top);
 prepare(p);
 if(simple()||distance<6){arrive();return}
 if(!home&&distance<height*1.22){
   address(p.id);
   p.section.scrollIntoView({behavior:'smooth',block:'start'});
   return;
 }
 const jump=()=>{
   if(ticket!==navigation)return;
   if(document.startViewTransition)document.startViewTransition(arrive);else arrive();
 };
 if(p.layer.classList.contains('ready'))jump();
 else Promise.race([p.loaded,new Promise(r=>setTimeout(r,190))]).then(jump);
}
$('#replay').onclick=()=>visit(pages[0]);
document.addEventListener('click',e=>{
 const a=e.target.closest('a[href^="#"]');
 if(!a||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
 const page=pages.find(p=>'#'+p.id===a.hash);
 if(page){e.preventDefault();visit(page)}
});
document.addEventListener('focusin',e=>{
 if(!e.target.matches('a:focus-visible,button:focus-visible'))return;
 const section=e.target.closest('section');
 if(!section||simple())return;
 const p=pages.find(v=>v.section===section);
 if(p.top-scrollY>height*.21||scrollY+height-p.bottom>height*.21){
   p.section.scrollIntoView({behavior:'instant'});render();
 }
});
const linked=pages.find(p=>location.hash==='#'+p.id);
if(linked&&linked.i){
 prepare(linked);unveil(true,false);away=true;
 linked.section.scrollIntoView({behavior:'instant'});
}
render();
