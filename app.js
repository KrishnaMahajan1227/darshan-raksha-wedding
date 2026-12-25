'use strict';
const asset = path => path; // Relative production paths. The standalone preview replaces this resolver.
const $ = selector => document.querySelector(selector);
const c = invitation, events = c.events, wedding = events.find(e=>e.id==='wedding');
const names = c.groom+' & '+c.bride, place = c.venue+', '+c.city;
const format = (date,long=false)=>new Date(date+'T12:00:00').toLocaleDateString('en-GB',{
  day:'numeric',month:'long',year:'numeric',weekday:long?'long':undefined
});
const directions = '<a class="action" href="'+c.maps+'" target="_blank" rel="noopener">Get directions ↗</a>';
document.title = names+' | Wedding invitation';
document.querySelectorAll('.names').forEach(n=>n.textContent=names);
$('article').innerHTML = `<p>Together with their families</p>
 <h1>${c.groom} <em>&</em> ${c.bride}</h1>
 <p>request the honour of your presence<br>as they celebrate their wedding.</p>
 <div class="dates"><div><small>Celebrations</small>${format(events[0].date)}</div>
 <div><small>Wedding</small>${format(wedding.date)}</div></div>
 <a href="#venue">${place}</a>`;
$('#date h2').textContent = format(wedding.date);
const photo = $('.photo');

photo.onerror=()=>{
  photo.onerror=null;
  photo.alt='Sunlight in the wedding courtyard';
  photo.src=asset('assets/photos/courtyard.webp');
};

photo.alt=c.photo?names:'Sunlight in the wedding courtyard';
photo.style.objectPosition=c.position;

for (const e of events) {
  const section = document.createElement('section');
  section.id=section.dataset.scene=e.id;
  section.className='event';
  const title=e.title.split(' ').map((word,i)=>{
    const parts=e.id==='sangeet'?[...word]:[word];
    return parts.map((part,j)=>`<span style="--n:${i+j}">${part}</span>`).join('');
  }).join(' ');
  section.innerHTML=`<button class="look" aria-label="Explore ${e.title} scene">
    <svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" aria-hidden="true"><path d="M2 8V2h6m4 0h6v6m0 4v6h-6m-4 0H2v-6"/></svg>Explore</button>
    <div class="copy">${engraving(e.id)}<small>${e.subtitle}</small><h2 aria-label="${e.title}">${title}</h2>
    <time datetime="${e.date}">${format(e.date,true)}${e.start?' · '+e.start+(e.end?' – '+e.end:'')+' IST':''}</time>
    ${e.dress?'<p><i style="background:'+e.colour+'"></i> '+e.dress+'</p>':''}
    <p>${e.line}</p>${e===wedding?'<strong>'+place+'</strong>':''}
    <div class="actions"><button data-save="${e.id}">Add to calendar</button>${e===wedding?directions:''}</div></div>`;
  const next=events[events.indexOf(e)+1];
  section.querySelector('.copy').insertAdjacentHTML('beforeend',`<a class="next" href="#${next?.id||'venue'}">${next?.title||'The venue'} <span aria-hidden="true">↓</span></a>`);
  section.querySelector('.look').onclick=()=>exploreScene(e);
  $('#venue').before(section);
}
$('.destination').innerHTML=`<small>The venue · ${c.city}</small><h2>${c.venue}</h2>
  <address>${c.address}</address><div class="actions">${directions}<button id="copy">Copy address</button>
  <button data-save="all">Add all to calendar</button><button id="share">Share invitation</button></div>
  <p>We can’t wait to celebrate with you.</p><a href="#invitation">↺　Return to beginning</a>`;
const sections=[...document.querySelectorAll('section')];
const labels=['Invitation','Save the date','The couple',...events.map(e=>e.title),'Venue'];
$('nav').innerHTML=sections.map((s,i)=>`<a href="#${s.id}"><span>0${i+1}</span>${labels[i]}</a>`).join('');

const body=document.body, chapters=$('#chapters'), cover=$('#cover'), skip=$('#skip');
const intro=sections[0], pull=$('#pull'), parchment=$('.scroll');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
if (navigator.hardwareConcurrency<=2 || navigator.connection?.saveData) body.classList.add('light');
const simple=()=>reduced.matches||body.classList.contains('light');

// A local file can play inline. Otherwise the guest controls playback in YouTube Music.
function setupSong(){
  const song=$('#song'), button=$('#music'), label=$('#musicLabel');
  const link=new URL(c.song);
  link.searchParams.set('t', c.startSeconds+'s');
  song.href=link.href;
  const player=$('#player');
  $('#player a').href=link.href;
  $('#player button').onclick=()=>player.close();
  player.onclose=()=>$('#player div').replaceChildren();
  song.onclick=e=>{
    if(!/^https?:$/.test(location.protocol))return;
    e.preventDefault();
    const frame=document.createElement('iframe');
    frame.title='Our song';
    frame.allow='autoplay; encrypted-media; fullscreen';
    frame.src='https://www.youtube-nocookie.com/embed/'+encodeURIComponent(link.searchParams.get('v'))+'?autoplay=1&playsinline=1&start='+Number(c.startSeconds);
    player.showModal();
    $('#player div').replaceChildren(frame);
  };
  if(!c.audio) return ()=>{};
  const audio=new Audio();
  let manualPause=false, failed=false, fadeTimer, attempt=0;
  song.hidden=true;
  button.hidden=false;
  function update(playing){
    button.classList.toggle('playing',playing);
    label.textContent=playing?'Pause':'Play music';
    button.setAttribute('aria-label',playing?'Pause music':'Play music');
  }
  function fallback(){
    clearInterval(fadeTimer);
    failed=true;
    button.hidden=true;
    song.hidden=false;
  }
  function rewind(){
    if(audio.readyState>0){
      const start=Number(c.localStartSeconds)||0;
      audio.currentTime=start>0 && start<audio.duration?start:0;
    }
  }
  function play(){
    if(failed||manualPause||!audio.paused)return;
    const ticket=++attempt;
    audio.play().catch(error=>{
      if(ticket!==attempt||manualPause)return;
      if(error.name==='NotSupportedError') fallback();
      else update(false);
    });
  }
  audio.onloadedmetadata=rewind;
  audio.onerror=fallback;
  audio.onplaying=()=>{
    update(true);
    clearInterval(fadeTimer);
    const initial=audio.volume;
    let step=0;
    if(initial<.79)fadeTimer=setInterval(()=>{
      audio.volume=initial+(.8-initial)*(++step/18);
      if(step===18)clearInterval(fadeTimer);
    },50);
  };
  audio.onpause=()=>{clearInterval(fadeTimer);update(false)};
  audio.onended=()=>{rewind();play()};
  button.onclick=()=>{
    manualPause=!audio.paused;
    if(manualPause)audio.pause();
    else play();
  };
  // A direct guest gesture may be required before the browser accepts sound.
  document.addEventListener('click',e=>{
    if(!e.target.closest('.tune')&&!manualPause&&audio.paused)play();
  },true);
  audio.volume=.08;
  audio.preload='auto';
  audio.src=asset(c.audio);
  play();
  return ()=>{
    if(failed)return;
    rewind();
    if(!manualPause){if(audio.paused)audio.volume=.08;play()}
  };
}
const restartSong=setupSong();

// The roller follows the finger. Releasing it finishes the same motion as a tap.
let drag=null;
function finishDrag(){
  drag=null;
  parchment.classList.remove('dragging');
  parchment.style.removeProperty('--pull');
}
function reveal(){
  finishDrag();
  if(parchment.classList.contains('unrolled'))return;
  parchment.classList.add('unrolled');
  tick();
  $('.paper').inert=false;
  pull.setAttribute('aria-expanded','true');
  $('.paper button').focus({preventScroll:true});
}
pull.onpointerdown=e=>{
  if(!e.isPrimary||e.button!==0)return;
  pull.setPointerCapture(e.pointerId);
  drag={y:e.clientY,distance:parchment.offsetHeight*.55};
  parchment.classList.add('dragging');
};
pull.onpointermove=e=>{
  if(!drag||!pull.hasPointerCapture(e.pointerId)||simple())return;
  const amount=Math.min(1,Math.max(0,(e.clientY-drag.y)/drag.distance));
  parchment.style.setProperty('--pull',amount.toFixed(3));
};
pull.onpointerup=e=>{
  if(!drag)return;
  if(e.clientY-drag.y>18)reveal();
  else finishDrag();
};
pull.onpointercancel=finishDrag;
pull.onclick=reveal;

// Native horizontal panning keeps the detail view responsive on touch screens.
const gallery=$('#gallery'), pan=$('.pan'), detail=$('.pan img');
$('#gallery button').onclick=()=>gallery.close();
function exploreScene(event){
  $('#sceneName').textContent=event.title;
  const preview=$('#'+event.id+' picture img');
  detail.src=preview.currentSrc||preview.src;
  detail.alt=event.title+' · '+event.subtitle;
  gallery.showModal();
  const centre=()=>pan.scrollLeft=(pan.scrollWidth-pan.clientWidth)*({haldi:.28,bangles:.26,mehendi:.74,sangeet:.76}[event.id]??.5);
  centre();
  const wide=new Image();
  wide.src=asset('assets/'+event.id+'-desktop.webp');
  wide.decode().then(()=>{
    if(!gallery.open||gallery.dataset.scene!==event.id)return;
    detail.src=wide.src;
    centre();
  }).catch(()=>{});
  gallery.dataset.scene=event.id;
}
let grab;
pan.onpointerdown=e=>{
  if(e.pointerType!=='mouse')return;
  pan.setPointerCapture(e.pointerId);
  grab=e.clientX+pan.scrollLeft;
};
pan.onpointermove=e=>{if(grab!=null)pan.scrollLeft=grab-e.clientX};
pan.onlostpointercapture=()=>grab=null;
detail.draggable=false;

// Every scene keeps its own crop and lighting. Defer the costly picture decode.
const pending=new WeakMap();
function prepare(section) {
  if(section.id==='date')return prepare(intro);
  if(pending.has(section))return pending.get(section);
  if(section.id==='couple'){
    photo.src=asset(c.photo||'assets/photos/courtyard.webp');
    const frame=$('.frame');
    frame.src=asset(matchMedia('(max-width:430px)').matches?'assets/frame-compact.webp':'assets/frame.webp');
    frame.decode().then(()=>section.classList.add('framed')).catch(()=>{
      if(frame.naturalWidth)section.classList.add('framed');
      else section.classList.add('unframed');
    });
  }
  const scene=document.createElement('div');
  scene.className='vista';
  scene.setAttribute('aria-hidden','true');
  scene.innerHTML='<div class="window"><div class="drift"><div class="scenery"><picture></picture>'+lighting(section.id)+'</div></div></div>';
  const picture=scene.querySelector('picture'), source=document.createElement('source'), image=new Image();
  const path='assets/'+section.dataset.scene;
  let done;
  const promise=new Promise(resolve=>done=resolve);
  pending.set(section,promise);
  image.alt='';
  image.fetchPriority=section===intro?'high':'auto';
  image.decoding='async';
  source.media='(orientation:portrait)';
  source.srcset=asset(path+'-mobile.webp');
  image.onload=async()=>{
    try{await image.decode()}catch{}
    if(!image.naturalWidth){done();return}
    scene.classList.add('ready');
    done();
  };
  image.onerror=()=>{
    if(source.parentNode){source.remove();image.src=asset(path+'-desktop.webp')}
    else done();
  };
  picture.append(source,image);
  image.src=asset(path+'-desktop.webp');
  (section===intro?$('.hall'):section).prepend(scene);
  return promise;
}
const nearby=new IntersectionObserver(entries=>{
  for(const entry of entries)if(entry.isIntersecting){
    nearby.unobserve(entry.target);
    prepare(entry.target);
  }
},{rootMargin:'75% 0px'});
const stage=new IntersectionObserver(entries=>{
  for(const {target,isIntersecting} of entries){
    target.classList.toggle('active',isIntersecting);
  }
},{rootMargin:'10% 0px'});
// Trigger the gold linework when the actual heading enters, even on short screens.
const show=new IntersectionObserver(entries=>{
  for(const {target,isIntersecting} of entries){
    if(isIntersecting)target.closest('section').classList.add('seen');
  }
},{rootMargin:'0px 0px -12% 0px'});
prepare(intro);
for(const s of sections){
  nearby.observe(s);
  stage.observe(s);
  show.observe(s.querySelector('.copy h2,figure,.scroll,.destination')||s);
}
document.onvisibilitychange=()=>body.classList.toggle('paused',document.hidden);

function unveil(instant=false,focus=true){
  if(cover.inert)return;
  body.classList.toggle('instant',instant);
  body.classList.add('opened');
  if(scrollY<innerHeight&&!simple())setTimeout(()=>prepare($('#couple')),850);
  cover.inert=true;
  $('article').inert=false;
  if(focus)$('article').focus({preventScroll:true});
}
cover.onclick=()=>unveil();
skip.onclick=()=>unveil(true);

let away=false;
function resetJourney(focus=false){
  away=false;
  body.classList.remove('instant','opened');
  cover.inert=false;
  $('article').inert=true;
  finishDrag();
  parchment.classList.remove('unrolled');
  pull.setAttribute('aria-expanded','false');
  $('.paper').inert=true;
  for(const s of sections)s.classList.remove('seen');
  intro.classList.add('seen');
  if(focus)cover.focus({preventScroll:true});
  restartSong();
}
function setAddress(id){
  const current=location.href.split('#')[0];
  try {history.replaceState(null,'',current+(id?'#'+id:''))} catch {}
}
function onScroll(){
  if(scrollY>innerHeight*.38){
    away=true;
    if(!cover.inert)unveil(true,false);
  } else if(away&&scrollY<=3){
    resetJourney();
    setAddress('');
  }
}
window.addEventListener('scroll',onScroll,{passive:true});

$('#menu').onclick=()=>{
  const mid=innerHeight/2;
  const index=sections.findIndex(s=>s.getBoundingClientRect().bottom>mid);
  [...$('nav').children].forEach((a,i)=>{
    if(i===index)a.setAttribute('aria-current','location');
    else a.removeAttribute('aria-current');
  });
  chapters.showModal();
};
chapters.onclick=e=>{if(e.target===chapters||e.target.closest('.close'))chapters.close()};
let journey=0;
function visit(section){
  const number=++journey;
  prepare(section);
  if(chapters.open)chapters.close();
  const home=section===intro;
  const commit=()=>{
    if(number!==journey)return;
    setAddress(home?'':section.id);
    section.scrollIntoView({behavior:'instant',block:'start'});
    if(home)resetJourney(true);
    else {
      away=true;
      unveil(true,false);
      section.tabIndex=-1;
      section.focus({preventScroll:true});
    }
  };
  const distance=Math.abs(section.getBoundingClientRect().top);
  if(simple()||distance<8){commit();return}
  if(!home && distance<=innerHeight*1.25){
    setAddress(section.id);
    section.scrollIntoView({behavior:'smooth'});
    return;
  }
  const transition=()=>{
    if(number!==journey)return;
    commit();
    const veil=$('.veil');
    veil.getAnimations().forEach(animation=>animation.cancel());
    veil.animate([{opacity:.55},{opacity:0}],{duration:340,easing:'ease-out'});
  };
  // Don't queue a long scroll through unrelated chapters on a distant jump.
  if((home||section.querySelector('.vista.ready')))transition();
  else Promise.race([prepare(section),new Promise(r=>setTimeout(r,150))]).then(transition);
}
$('#replay').onclick=()=>visit(intro);
document.addEventListener('click',e=>{
  const link=e.target.closest('a[href^="#"]');
  if(!link||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
  const target=sections.find(s=>'#'+s.id===link.hash);
  if(target){e.preventDefault();visit(target)}
});
const linked=sections.find(s=>location.hash==='#'+s.id);
if(linked&&linked!==intro){
  prepare(linked);
  unveil(true,false);
  linked.scrollIntoView({behavior:'instant'});
  away=true;
}

const midnight=Date.parse(wedding.date+'T00:00:00+05:30');
function tick(){
  const t=Math.ceil((midnight-Date.now())/1000);
  if(t<=0){
    $('#clock').textContent=t>-86400?'Today is our wedding day!':'Thank you for celebrating with us.';
    $('#date p').hidden=true;
    return;
  }
  if(!document.hidden && (!$('#clock').children.length || parchment.classList.contains('unrolled'))) $('#clock').innerHTML=[Math.floor(t/86400),Math.floor(t/3600)%24,Math.floor(t/60)%60,t%60]
    .map((v,i)=>'<div>'+String(v).padStart(2,'0')+'<small>'+['Days','Hours','Minutes','Seconds'][i]+'</small></div>').join('');
  clearTimeout(clockTimer);clockTimer=setTimeout(tick,1000);
}
let clockTimer;
tick();

function calendar(id){
  const stamp=d=>d.toISOString().replace(/[-:]/g,'').replace(/\.\d+Z/,'Z');
  const escape=s=>s.replace(/[\\,;]/g,'\\$&').replace(/\n/g,'\\n');
  const lines=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Alottt//Wedding//EN'];
  for(const e of events.filter(e=>id==='all'||e.id===id)){
    lines.push('BEGIN:VEVENT','UID:'+e.date+'-'+e.id+'-darshan-raksha@alottt.com',
      'DTSTAMP:'+stamp(new Date()),'SUMMARY:'+escape(names+' — '+e.title));
    if(e.start){
      const utc=time=>stamp(new Date(e.date+'T'+time+':00+05:30'));
      lines.push('DTSTART:'+utc(e.start));
      if(e.end>e.start)lines.push('DTEND:'+utc(e.end));
    }else{
      lines.push('DTSTART;VALUE=DATE:'+e.date.replaceAll('-',''),
        'DTEND;VALUE=DATE:'+stamp(new Date(Date.parse(e.date)+86400000)).slice(0,8));
    }
    if(e===wedding)lines.push('LOCATION:'+escape(c.venue+', '+c.address),'URL:'+c.maps);
    lines.push('END:VEVENT');
  }
  lines.push('END:VCALENDAR','');
  const encoder=new TextEncoder();
  const body=lines.map(line=>{
    let result='',length=0;
    for(const char of line){
      const bytes=encoder.encode(char).length;
      if(length+bytes>75){result+='\r\n ';length=1}
      result+=char;length+=bytes;
    }
    return result;
  }).join('\r\n');
  const a=document.createElement('a');
  a.href=URL.createObjectURL(new Blob([body],{type:'text/calendar;charset=utf-8'}));
  a.download=c.groom+'-'+c.bride+'-'+id+'.ics';a.click();
  setTimeout(()=>URL.revokeObjectURL(a.href),30000);
}
document.querySelectorAll('[data-save]').forEach(b=>b.onclick=()=>calendar(b.dataset.save));
let toast;
async function copy(text,message){
  try{
    await navigator.clipboard.writeText(text);
    $('output').textContent=message;
    clearTimeout(toast);toast=setTimeout(()=>$('output').textContent='',2600);
  }catch{prompt('Copy this text',text)}
}
$('#copy').onclick=()=>copy(c.venue+', '+c.address,'Address copied');
$('#share').onclick=async()=>{
  const url=c.siteUrl||(/^https?:$/.test(location.protocol)?location.href.split('#')[0]:'');
  const text=names+' · '+format(wedding.date)+' · '+place;
  if(navigator.share)try{await navigator.share({text,...(url?{url}:{})});return}catch(err){if(err.name==='AbortError')return}
  copy(url||text+' '+c.maps,url?'Invitation link copied':'Invitation details copied');
};


// Tilt only the object under the pointer. Vertical touch movement remains native.
for(const node of [$('.book'),$('figure')]){
  let bounds,draw=0;
  function settle(){
    cancelAnimationFrame(draw);
    node.style.removeProperty('transform');
    node.classList.remove('handling');
    bounds=null;
  }
  node.addEventListener('pointerenter',()=>{bounds=node.getBoundingClientRect()});
  node.addEventListener('pointermove',event=>{
    if(simple()||!event.isPrimary||!bounds||(node.contains(cover)&&cover.inert))return;
    const x=(event.clientX-bounds.left)/bounds.width-.5;
    const y=(event.clientY-bounds.top)/bounds.height-.5;
    cancelAnimationFrame(draw);
    draw=requestAnimationFrame(()=>{
      node.classList.add('handling');
      node.style.transform=`perspective(1300px) rotateY(${x*9}deg) rotateX(${-y*7}deg)`;
    });
  },{passive:true});
  for(const type of ['pointercancel','pointerleave','pointerup','click'])node.addEventListener(type,settle);
}
