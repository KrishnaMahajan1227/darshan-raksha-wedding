'use strict';
const world=$('.stage'),landing=$('.landing');
const scenes={
 invitation:['walk','walk-wide'],letter:['veranda',null],
 date:['veranda',null],couple:[null,null],
 ...Object.fromEntries(events.map(e=>[e.id,[e.id,null]])),
 venue:['dusk',null]
};
// Related passages share a single decoded painting, lights and particle field.
const art=new Map();
const pages=sections.map((section,i)=>{
 if(section.dataset.art){
   const original=art.get(section.dataset.art);
   return {i,section,id:section.id,original,layer:original.layer};
 }
 const id=section.id,layer=document.createElement('div');
 layer.className='scene '+id;
 layer.innerHTML=`<div class="lens"><div class="image"><picture></picture></div></div>`;
 if(events.some(e=>e.id===id)||id==='venue'){
   // The reception has its own portrait within the same dusk frame.
   if(section.classList.contains('dusk'))layer.classList.add('venue');
   else layer.classList.add('painting');
   const plate=document.createElement('div');
   plate.className='plate';
   const picture=layer.querySelector('picture');
   picture.replaceWith(plate);plate.append(picture);
 }
 if(i===0)layer.classList.add('walk');
 world.append(layer);
 const page={i,section,id,layer,image:layer.querySelector('.image')};
 art.set(id,page);
 return page;
});
// Only request the selected orientation and size. Each original remains available
// to browsers without AVIF support, and as a retry for failed optimized images.
const smallScreen='(orientation: portrait) and (max-width: 480px)';
const wideScreen='(orientation: landscape)';
function sourceFor(picture,file,media,type){
 const source=document.createElement('source');
 if(type)source.type=type;
 if(media)source.media=media;
 source.srcset=asset(file);
 picture.append(source);
}
function prepare(entry,urgent=false){
 const page=entry.original||entry;
 if(page.loaded){
   if(urgent)page.photo.fetchPriority='high';
   return page.loaded;
 }
 const {id,layer}=page,[portrait,wide]=scenes[id];
 const name=id==='couple'?'couple':portrait;
 const picture=layer.querySelector('picture'),photo=new Image();
 const custom=id==='couple'&&c.photo!=='assets/couple.jpg';
 const fallback=id==='couple'?(c.photo||'assets/swing.webp'):'assets/'+name+'.webp';
 if(!custom&&studies[name]){
   const study=new Image();
   study.alt='';study.className='study';
   if(id==='couple')study.style.objectPosition=c.position;
   study.src=studies[name];
   picture.before(study);
 }
 layer.classList.add('primed');
 page.photo=photo;
 photo.alt='';photo.decoding='async';photo.fetchPriority=urgent?'high':'low';
 if(id==='couple')photo.style.objectPosition=c.position;
 if(!custom){
   if(wide)sourceFor(picture,'assets/fast/'+wide+'.avif',wideScreen,'image/avif');
   if(!['veranda','dusk'].includes(name))sourceFor(picture,'assets/fast/'+name+'-small.avif',smallScreen,'image/avif');
   sourceFor(picture,'assets/fast/'+name+'.avif',null,'image/avif');
   if(wide)sourceFor(picture,'assets/'+wide+'.webp',wideScreen);
 }
 page.loaded=new Promise(resolve=>{
   photo.onload=async()=>{
     const current=photo.currentSrc;
     try{await photo.decode()}catch{}
     if(current!==photo.currentSrc)return;
     if(photo.naturalWidth){
       if(page.inset)page.inset.style.backgroundImage='url("'+current+'")';
       layer.classList.add('ready');
     }
     if(page.i!==active)atmosphere.warm(page);
     resolve();
   };
   let lastResort=false;
   photo.onerror=()=>{
     const avif=picture.querySelectorAll('source[type="image/avif"]');
     if(avif.length){avif.forEach(el=>el.remove());return}
     const landscape=picture.querySelector('source');
     if(landscape){landscape.remove();return}
     if(id==='couple'&&!lastResort){lastResort=true;photo.src=asset('assets/swing.webp');return}
     // Keep the matching embedded image visible even if every network request failed.
     photo.hidden=true;layer.classList.remove('ready');resolve();
   };
 });
 picture.append(photo);
 photo.src=asset(fallback);
 if(id==='invitation'){
   // Keep the painted couple registered to the full source, even when cropped.
   const scene=document.createElement('div');
   scene.className='walk-art';
   picture.before(scene);
   const inset=document.createElement('div');
   inset.className='walk-inset';
   scene.append(picture,inset);
   page.inset=inset;
 }
 return page.loaded;
}

// Fetch in reading order, keeping at most two future independent paintings warm.
// A new manual destination always wins over work queued by an earlier chapter.
let batch=0,extrasStarted=false,profilesStarted=false;
const ornaments=[];
function extras(){
 if(extrasStarted)return;
 extrasStarted=true;
 body.classList.add('secondary');
 atmosphere.load();
}
function loadProfiles(){
 if(profilesStarted)return;
 profilesStarted=true;
 if(document.querySelector('meta[name="release"]')){
   const link=document.createElement('link');
   link.rel='stylesheet';link.href=asset('mattes.css');link.fetchPriority='low';
   document.head.append(link);
 }
}
function ahead(){
 const job=++batch;
 if(document.hidden)return;
 const index=active;
 const current=prepare(pages[index],true);
 if(index>0)loadProfiles();
 if(index<=2){
   const files=['assets/rod.webp','assets/tassel.webp'];
   const count=index>0?files.length:0;
   while(ornaments.length<count){
     const image=new Image();image.fetchPriority='low';
     image.src=asset(files[ornaments.length]);ornaments.push(image);
   }
 }
 // Warm the next illustration during the cover, before a guest swipes.
 if(!opened){
   current.then(()=>{
     if(job!==batch||document.hidden)return;
     extras();
     if(!navigator.connection?.saveData)prepare(pages[1]);
   });
   return;
 }
 const limit=navigator.connection?.saveData?1:2;
 let seen=new Set([pages[index].layer]);
 let chain=Promise.race([current,wait(850)]);
 if(index===0)chain.then(loadProfiles);
 for(let i=index+1;i<pages.length&&seen.size<=limit;i++){
   const next=pages[i];
   if(seen.has(next.layer))continue;
   seen.add(next.layer);
   chain=chain.then(()=>{
     if(job===batch&&!document.hidden)return prepare(next);
   });
 }
}

// A single clock owns the current chapter, its reveal and the optional continuous journey.
const flow=$('#flow');
let active=0, elapsed=0, auto=c.autoplay&&!reduced.matches, pending=null, switching=false, queued=0;
let opened=false, frame=0, last=0, ticket=0, held=false, completeAt=0;
const atmosphere=createAtmosphere();
const veil=$(".honey");
const firstPainting=$('.swing-view img');
// The same swing and walk are embedded in the page. Never block a tap or
// the cover animation on network, font, decode or autoplay promises.
let coverReady=false;
function startOverture(){
 // The inline cover handler starts sharpening as soon as the image decodes.
 // Start loading the next chapter as soon as the cover is ready. If the
 // request stalls, the embedded paintings still allow immediate navigation.
 function warmNext(){
   if(!opened&&!document.hidden)ahead();
 }
 Promise.race([firstPainting.coverDecoded,wait(850)]).then(warmNext);
 coverReady=true;
 elapsed=0;last=performance.now();
 assessMotion();resume();

}
function state(){
 flow.classList.toggle('stopped',!auto);
 flow.setAttribute('aria-label',auto?'Pause automatic chapters':'Play automatic chapters');
 flow.hidden=active===pages.length-1;
}
// A single swipe always changes chapters at normal text size. At high zoom
// the document itself remains scrollable before continuing to the next scene.
function edge(dir){
 const root=document.scrollingElement;
 return dir<0?root.scrollTop<=2:root.scrollTop+root.clientHeight>=root.scrollHeight-3;
}
function manualScroll(){
 if(auto){auto=false;state();schedule()}
}
window.addEventListener('resize',()=>{
 if(!switching&&coverReady){account();state();schedule()}
},{passive:true});
// Short deadlines keep static chapters idle between reveals.
function account(){
 const now=performance.now();
 if(last&&!held&&!switching&&!body.classList.contains('paused'))elapsed+=now-last;
 last=now;
}
function freeze(){
 account();clearTimeout(frame);frame=last=0;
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
 if(!coverReady)return;
 let deadline=pending!==null?completeAt:auto&&active<pages.length-1?Math.max(completeAt,duration):Infinity;
 if(active===2&&!parchment.classList.contains('unrolled')&&!drag)deadline=Math.min(deadline,490);
 if(isFinite(deadline))frame=setTimeout(advance,Math.max(1,deadline-elapsed));
}
function advance(){
 account();
 if(held||switching||document.hidden)return;
 if(active===2&&elapsed>=489&&!drag&&!parchment.classList.contains('unrolled'))reveal();
 const duration=1000*(c.timing[opened?pages[active].id:'opening']||9);
 if(elapsed>=completeAt&&pending!==null){
   const index=pending;pending=null;visit(index,true);return;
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
 if(simple()){auto=false;atmosphere.stop();completeAt=0}
 else {atmosphere.load();atmosphere.start(opened?(pages[active].original||pages[active]):null)}
 state();resume();
}
function show(index,focus=false){
 
 const old=pages[active],page=pages[index];
 if(old.section!==page.section)old.section.hidden=true;
 old.section.classList.remove('here','leaving');
 const shared=old.layer===page.layer;
 if(!shared){
   old.layer.classList.remove('live');
   clearTimeout(old.layer.cleanup);
   old.layer.cleanup=setTimeout(()=>old.layer.classList.remove('developed','approach'),1250);
   old.layer.style.zIndex=1;
 }
 clearTimeout(page.layer.cleanup);
 page.layer.classList.remove('approach');
 active=index;
 elapsed=0;last=performance.now();pending=null;switching=false;
 // A separate gesture can skip a reveal. Automatic reading times stay unchanged.
 completeAt=simple()||!opened?0:380;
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
 if(opened){extras();ahead()}
 else if(coverReady)ahead();
 scrollTo(0,0);
 if(focus){page.section.tabIndex=-1;page.section.focus({preventScroll:true})}
 if(simple())atmosphere.stop();
 else if(!shared||!opened)atmosphere.start(opened?(page.original||page):null);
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
 if(!opened&&!switching)unveil();
}
function unveil(instant=false){
 if(opened)return;
 opened=true;
 body.classList.remove('returning');
 body.classList.toggle('instant',instant);
 body.classList.add('opened');
 if(!instant&&!simple())veil.className='honey orchard';
 cover.inert=true;landing.inert=false;
 if(document.activeElement===cover){landing.tabIndex=-1;landing.focus({preventScroll:true})}
 if(!instant){extras();ahead()}
 elapsed=0;last=performance.now();completeAt=instant||simple()?0:1000;
 if(!instant&&!simple()){atmosphere.start(pages[0]);atmosphere.breeze(1)}
 resume();
}
function reset(){
 ++ticket;
 veil.className='honey';
 const entry=pages[0].layer;
 entry.querySelectorAll('.illumination,.air').forEach(n=>n.remove());
 delete entry.dataset.lit;
 opened=false;queued=0;
 body.classList.remove('opened','instant');
 body.classList.add('returning');
 // A tap during lettering should fade the current frame. Replay starts it anew.
 for(const a of cover.getAnimations({subtree:true})){
   if(a.animationName)a.currentTime=0;
 }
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
 pending=null;
 if(index===0){reset();return}
 if(index===active&&!switching){elapsed=0;last=performance.now();resume();return}
 const token=++ticket;
 switching=true;
 const old=pages[active], page=pages[index];
 ++batch;queued=0;
 prepare(page,true);
 // The small study is always local. Let the outgoing dissolve cover the full decode.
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
 if(!simple()&&!direct)await wait(entering?805:old.layer===page.layer?320:210);
 if(token!==ticket)return;
 show(index,focus||old.section.contains(document.activeElement));
 if(queued){const dir=queued;queued=0;step(dir)}
}
function step(dir){
 account();
 if(switching){queued=dir;return}
 if(!opened){if(dir>0)requestEntry();return}
 if(active===0&&dir<0){reset();return}
 const index=Math.max(0,active+dir);
 if(!pages[index])return;
 if(elapsed<completeAt){
   pending=index;
   if(index>0)prepare(pages[index],true);
   resume();return
 }
 visit(index);
}
cover.onclick=requestEntry;
$('#continueGuide').onclick=()=>step(1);
flow.onclick=()=>{
 account();
 
 auto=!auto;pending=null;queued=0;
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

let start,wheelEnd=0,wheelStep=0,total=0,spent=false;
window.addEventListener('touchstart',e=>{
 account();held=true;clearTimeout(frame);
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
 const delta=e.deltaY*(e.deltaMode?20:1);
 // A continuous mouse wheel must be able to move on. Ignore the weak
 // momentum tail of a trackpad swipe and allow deliberate reversals.
 const continuous=spent&&now-wheelStep>740&&Math.abs(delta)>=54;
 if(now-wheelEnd>170||continuous||(total*delta<0&&Math.abs(delta)>8)){spent=false;total=0}
 wheelEnd=now;
 if(spent)return;
 if(!edge(e.deltaY)){spent=true;wheelStep=now;manualScroll();return}
 total+=delta;
 if(Math.abs(total)>35){spent=true;wheelStep=now;step(Math.sign(total))}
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
     const area=document.scrollingElement;
     const visible=area.clientHeight-(parseFloat(getComputedStyle(area).paddingTop)||0);
     area.scrollBy({top:dir*visible*.78,behavior:simple()?'instant':'smooth'});
   }
 }
});
document.onvisibilitychange=()=>{held=false;if(document.hidden)freeze();else{resume();ahead()}};
reduced.addEventListener('change',updateMotionMode);
pages.forEach(p=>p.section.hidden=p.i!==0);
// Older links to the wedding time open the Muhurtham scene.
function linkedPage(hash){
 const target=hash==='#muhurtham'?'#wedding':hash;
 return pages.findIndex(p=>'#'+p.id===target);
}
const earlyOpen=cover.endStartup?.();
const initial=linkedPage(location.hash);
body.classList.remove('warming');
body.classList.toggle('quiet',simple());
show(0);
startOverture();
if(initial>0){auto=false;visit(initial)}
else if(earlyOpen){startMusic();requestEntry()}
// A guest may open a direct link while this same tab is already showing another scene.
window.addEventListener('hashchange',()=>{
 const target=location.hash?linkedPage(location.hash):0;
 if(target<0)return;
 if(target>0){auto=false;state()}
 visit(target,true);
});
