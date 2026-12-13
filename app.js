'use strict';
const asset = path => path; // Relative production paths. The standalone preview replaces this resolver.
const $ = selector => document.querySelector(selector);
const c = invitation, events = c.events, wedding = events.find(e=>e.id==='wedding');
const names = c.groom+' & '+c.bride, place = c.venue+', '+c.city;
const format = (date,long=false)=>new Date(date+'T12:00:00').toLocaleDateString('en-GB',{
  day:'numeric',month:'long',year:'numeric',weekday:long?'long':undefined
});
const scenes={haldi:['The morning light','Discover the Haldi thali','Turmeric, marigolds & blessings','24% 75%'],mehendi:['In the garden','Discover the henna tray','Henna & intricate patterns','67% 67%'],bangles:['An intimate tradition','Discover the heirloom bangles','Silk & traditional bangles','27% 75%'],sangeet:['As evening falls','Discover the musical setting','Strings, tabla & lantern light','76% 74%'],wedding:['The sacred mandap','Discover the wedding mandap','Sacred fire & golden temple lamps','50% 43%']};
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
$('#pull span').innerHTML='Pull to reveal our special day <small>'+format(wedding.date)+'</small>'; 
const photo = $('.photo');

photo.onerror=()=>{
  photo.onerror=null;
  photo.alt='Sunlight in the wedding courtyard';
  photo.src=asset('assets/photos/courtyard.webp');
};

photo.alt=c.photo?names:'Sunlight in the wedding courtyard';
photo.style.objectPosition=c.position;

for (const e of events) {
  const art=scenes[e.id];
  const section = document.createElement('section');
  section.id=section.dataset.scene=e.id;
  section.className='event';
  section.innerHTML=`<div class="scene-inspect"><button class="inspect" aria-pressed="false"><span class="lens" aria-hidden="true"></span><span>${art[1]}</span></button><span class="detail-note" aria-hidden="true">${art[2]}</span></div><div class="copy"><div class="chapter-kicker"><span>0${events.indexOf(e)+1} / 05</span><span>${art[0]}</span></div>${engraving(e.id)}<small>${e.subtitle}</small><h2>${e.title}</h2>
    <time datetime="${e.date}">${format(e.date,true)}${e.start?' · '+e.start+(e.end?' – '+e.end:'')+' IST':''}</time>
    ${e.dress?'<p><i style="background:'+e.colour+'"></i> '+e.dress+'</p>':''}
    <p>${e.line}</p>${e===wedding?'<strong>'+place+'</strong>':''}
    <div class="actions"><button data-save="${e.id}">Add to calendar</button>${e===wedding?directions:''}</div></div>`;
  section.style.setProperty('--focus-origin',art[3]);
  $('#venue').before(section);
  const inspect=section.querySelector('.inspect');
  inspect.onclick=()=>{const open=section.classList.toggle('inspect-open');inspect.setAttribute('aria-pressed',String(open));inspect.querySelector('span:last-child').textContent=open?'Return to the scene':art[1]};
}
$('.destination').innerHTML=`<small>The venue · ${c.city}</small><h2>${c.venue}</h2>
  <address>${c.address}</address><div class="actions">${directions}<button id="copy">Copy address</button>
  <button data-save="all">Add all to calendar</button><button id="share">Share invitation</button></div>
  <p>We can’t wait to celebrate with you.</p><a href="#invitation">↺　Return to beginning</a>`;
const sections=[...document.querySelectorAll('section')];
const labels=['Invitation','Save the date','The couple',...events.map(e=>e.title),'Venue'];
const trail=document.createElement('div');trail.className='journey-trail';trail.innerHTML='<span id="chapter-count">01 / 09</span><span class="trail-line"><i></i></span><span id="chapter-name">Invitation</span>';trail.setAttribute('aria-hidden','true');$('header').after(trail);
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
  scene.innerHTML='<div class="window"><div class="scenery"><picture></picture>'+lighting(section.id)+'</div></div>';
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
},{rootMargin:'125% 0px'});
const stage=new IntersectionObserver(entries=>{
  for(const {target,isIntersecting} of entries){
    target.classList.toggle('active',isIntersecting);
    if(!isIntersecting&&target.classList.contains('inspect-open')){target.classList.remove('inspect-open');const b=target.querySelector('.inspect');b.setAttribute('aria-pressed','false');b.querySelector('span:last-child').textContent=scenes[target.id][1]}
  }
},{rootMargin:'0px'});
// Trigger the gold linework when the actual heading enters, even on short screens.
const show=new IntersectionObserver(entries=>{
  for(const {target,isIntersecting} of entries){
    if(isIntersecting)target.closest('section').classList.add('seen');
  }
},{rootMargin:'0px 0px 2% 0px'});
const currentChapter=new IntersectionObserver(entries=>{for(const {target,isIntersecting} of entries)if(isIntersecting){const i=sections.indexOf(target);$('#chapter-count').textContent=String(i+1).padStart(2,'0')+' / 09';$('#chapter-name').textContent=labels[i];trail.style.setProperty('--progress',(i+1)/sections.length);trail.dataset.chapter=target.id;if(sections[i+1])prepare(sections[i+1])}},{rootMargin:'-48% 0px -48% 0px'});
prepare(intro);
for(const s of sections){currentChapter.observe(s);
  nearby.observe(s);
  stage.observe(s);
  show.observe(s.querySelector('.copy,figure,.scroll,.destination')||s);
}
document.onvisibilitychange=()=>body.classList.toggle('paused',document.hidden);

function unveil(instant=false,focus=true){
  if(cover.inert)return;
  body.classList.toggle('instant',instant);
  body.classList.add('opened');
  if(scrollY<innerHeight&&!simple())prepare($('#couple'));
  cover.inert=true;
  $('article').inert=false;
  if(focus)$('article').focus({preventScroll:true});
}
cover.onclick=()=>unveil();
skip.onclick=()=>unveil(true);

let away=false;
let lastReset=0;
function resetJourney(focus=false){
  lastReset=performance.now();away=false;
  body.classList.remove('instant','opened');
  cover.inert=false;
  $('article').inert=true;
  finishDrag();
  parchment.classList.remove('unrolled');
  pull.setAttribute('aria-expanded','false');
  $('.paper').inert=true;
  for(const s of sections){s.classList.remove('seen','inspect-open');const b=s.querySelector('.inspect');if(b){b.setAttribute('aria-pressed','false');b.querySelector('span:last-child').textContent=scenes[s.id][1]}}
  intro.classList.add('seen');trail.dataset.chapter='invitation';trail.style.setProperty('--progress',1/sections.length);$('#chapter-count').textContent='01 / 09';$('#chapter-name').textContent='Invitation';
  if(focus)cover.focus({preventScroll:true});
  restartSong();
}
function setAddress(id){
  const current=location.href.split('#')[0];
  try {history.replaceState(null,'',current+(id?'#'+id:''))} catch {}
}
function onScroll(){
  if(performance.now()-lastReset<150)return;
  if(scrollY>innerHeight*.58){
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
function visit(section){
  if(chapters.open)chapters.close();const home=section===intro;prepare(section);setAddress(home?'':section.id);
  if(home){window.scrollTo({top:0,behavior:'instant'});resetJourney(true);return}
  away=true;unveil(true,false);const distance=Math.abs(section.getBoundingClientRect().top);
  section.scrollIntoView({behavior:!simple()&&distance<innerHeight*1.25?'smooth':'instant',block:'start'});section.tabIndex=-1;section.focus({preventScroll:true});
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
const clock=$('#clock');clock.innerHTML=['Days','Hours','Minutes','Seconds'].map(label=>'<div><span>00</span><small>'+label+'</small></div>').join('');const digits=[...clock.querySelectorAll('span')];
function tick(){const t=Math.ceil((midnight-Date.now())/1000);if(t<=0){clock.textContent=t>-86400?'Today is our wedding day!':'Thank you for celebrating with us.';$('#date p').hidden=true;return}const values=[Math.floor(t/86400),Math.floor(t/3600)%24,Math.floor(t/60)%60,t%60];digits.forEach((node,i)=>{const value=String(values[i]).padStart(2,'0');if(node.textContent!==value)node.textContent=value});setTimeout(tick,1000-Date.now()%1000)}tick();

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
  a.download='Darshan-Raksha-'+id+'.ics';a.click();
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

