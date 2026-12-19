'use strict';
// This resolver is replaced with an embedded asset table only for the single-file preview.
const asset = path => path;
const $ = selector => document.querySelector(selector);
const c=invitation,events=c.events,wedding=events.find(e=>e.id==='wedding');
const names=c.groom+' & '+c.bride,place=c.venue+', '+c.city;
const format=(date,long=false)=>new Date(date+'T12:00:00').toLocaleDateString('en-GB',{
 day:'numeric',month:'long',year:'numeric',weekday:long?'long':undefined
});
const day=d=>+d.slice(-2);
const range=events[0].date.slice(0,7)===wedding.date.slice(0,7)
 ? day(events[0].date)+' & '+format(wedding.date)
 : format(events[0].date)+' – '+format(wedding.date);
const icon=id=>`<svg aria-hidden="true"><use href="#${id}"/></svg>`;
const directions=`<a class="action line" href="${c.maps}" target="_blank" rel="noopener">Get directions${icon('ne')}</a>`;
const body=document.body,chapters=$('#contents'),cover=$('#cover');
const pull=$('#pull'),parchment=$('.scroll'), intro=$('#invitation');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
if(navigator.hardwareConcurrency<=4||navigator.deviceMemory<=2||navigator.connection?.saveData)body.classList.add('economy');
const simple=()=>reduced.matches;

$('.landing h1').textContent=c.venue;
$('.landing .city').textContent=c.city;
document.title=names+' · Wedding invitation';
document.querySelectorAll('.names,#contents-title').forEach(el=>el.textContent=names);
$('.signature').innerHTML=`<span>${c.groom}</span><i>&amp;</i><span>${c.bride}</span>`;
$('.cover-date').textContent=range;
$('.cover-place').textContent=c.city;
$('.ivory').innerHTML=`<p>With the blessings of their families</p>
 <h2>${c.groom} <i>&amp;</i> ${c.bride}</h2>
 <p>invite you to be there<br>when they say their vows.</p>
 <div class="dates"><div><small>Celebrations</small>${format(events[0].date)}</div>
 <div><small>Wedding</small>${format(wedding.date)}</div></div>
 <a href="#venue">${place}</a>`;
$('#date h2').textContent=format(wedding.date);
$('.engraving').innerHTML=portraitFrame();
const photo=$('.photo');
function portrait(){
 if(photo.getAttribute('src'))return;
 photo.style.objectPosition=c.photo?c.position:'50% 50%';
 photo.alt=c.photo?names:'Two jasmine and rose wedding garlands on a wooden swing';
 photo.onerror=()=>{photo.onerror=null;photo.alt='Wedding garlands';photo.src=asset('assets/swing.webp')};
 photo.src=asset(c.photo||'assets/swing.webp');
}

// One schedule drives the visible text, the menu and calendar downloads.
function clockLabel(time){
 const [hour,minute]=time.split(':');
 return (+hour%12||12)+':'+minute+(+hour<12?' AM':' PM');
}
for(const e of events){
 const valid=value=>/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(value);
 if(!valid(e.start))e.start='';
 if(!e.start||!valid(e.end)||e.end===e.start)e.end='';
 const s=document.createElement('section');
 s.id=e.id;s.dataset.name=e.title;s.className='event';
 s.setAttribute('aria-labelledby',e.id+'Title');
 const title=e.id==='bangles'?e.title.replace(' Ceremony',' <em>Ceremony</em>'):
    e===wedding?e.title.replace('The ','<em>The</em> '):e.title;
 const when=format(e.date,true).replace(' ',' · ');
 const hours=e.start?clockLabel(e.start)+(e.end?' – '+clockLabel(e.end):'')+' IST':c.pendingTime;
 const starts=e.date+(e.start?'T'+e.start+':00+05:30':'');
 s.innerHTML=`<div class="content">
  <small class="prelude ruling">${e.prelude}</small>
  <h2 id="${e.id}Title">${title}</h2>
  <time datetime="${starts}">${when}<span class="hour">${hours}</span></time>
  <p>${e.line}</p>
  ${e.dress?'<span class="dress"><i style="background:'+e.colour+'"></i>'+e.dress+'</span>':''}
  ${e===wedding?'<strong>'+place+'</strong>':''}
  <div class="actions"><button class="line" data-save="${e.id}">Add to calendar</button>${e===wedding?directions:''}</div>
 </div>`;
 // A single pass of foil catches the light after the calligraphy settles.
 const heading=s.querySelector('h2'),foil=document.createElement('span');
 foil.className='foil';foil.setAttribute('aria-hidden','true');
 foil.textContent=heading.textContent;
 heading.append(foil);
 $('#venue').before(s);
}
$('.destination').innerHTML=`<small>See you in ${c.city}</small>
<h2>${c.venue.replace(' Tree','<br><em>Tree</em>')}</h2>
<address>${c.address}</address>
<div class="location">${directions}<button id="copy" class="line">${icon('copyIcon')}Copy address</button></div>
<div class="utilities"><button data-save="all">Save all events</button><button id="share">${icon('shareIcon')}Share invitation</button></div>
<a href="#invitation" class="return">${icon('reprise')}Replay invitation</a>`;
document.querySelectorAll('[data-save]').forEach(b=>b.insertAdjacentHTML('afterbegin',icon('calendar')));
const sections=[...document.querySelectorAll('main section')];
$('nav').innerHTML=sections.map(s=>{const e=events.find(v=>v.id===s.id);return `<a href="#${s.id}">${s.dataset.name}${e?'<small>'+day(e.date)+' '+new Date(e.date+'T12:00:00').toLocaleDateString('en-GB',{month:'short'})+(e.start?'<br>'+clockLabel(e.start):'')+'</small>':icon('ne')}</a>`}).join('');

// Use one native audio element. A pause is a persistent choice for this visit.
let musicPosition=()=>null;
function setupSong(){
 const link=new URL(c.song),song=$('#song'),button=$('#music'),track=$('#track');
 link.searchParams.set('t',c.startSeconds+'s');
 song.href=track.href=link.href;
 let paused=false,unavailable=false,fadeTimer;
 const audio=new Audio();
 musicPosition=()=>audio.paused||audio.readyState<2||unavailable?null:audio.currentTime;
 function fallback(){
   clearInterval(fadeTimer);unavailable=true;
   button.hidden=true;song.hidden=false;
 }
 function indicate(playing){
   button.classList.toggle('playing',playing);
   const label=playing?'Pause music':'Play music';
   button.setAttribute('aria-label',label);
   $('#musicLabel').textContent=label;
 }
 function rewind(){
   const start=Number(c.localStartSeconds)||0;
   if(audio.readyState)audio.currentTime=start>0&&start<audio.duration?start:0;
 }
 function fadeIn(){
   clearInterval(fadeTimer);
   const initial=audio.volume;
   let n=0;
   if(initial<.76)fadeTimer=setInterval(()=>{
     audio.volume=initial+(.76-initial)*(++n/20);
     if(n>=20)clearInterval(fadeTimer);
   },50);
 }
 function play(){
   if(paused||unavailable||!audio.paused)return;
   audio.play().catch(error=>{
     if(error.name==='NotSupportedError')fallback();
     if(audio.paused)indicate(false);
   });
 }
 if(!c.audio){fallback();return ()=>{}}
 track.onclick=()=>{paused=true;audio.pause();chapters.close()};
 button.hidden=false;
 audio.onerror=fallback;
 audio.onplay=()=>indicate(true);
 audio.onplaying=fadeIn;
 audio.onpause=()=>{clearInterval(fadeTimer);indicate(false)};
 audio.onended=()=>{rewind();play()};
 audio.loop=!Number(c.localStartSeconds);
 if(!audio.loop)audio.onloadedmetadata=rewind;
 button.onclick=()=>{
   paused=!audio.paused;
   if(paused)audio.pause();else play();
 };
 document.addEventListener('click',e=>{
   if(!e.target.closest('.tune,#track'))play();
 },true);
 document.addEventListener('keydown',e=>{
   if(!e.repeat&&!e.target.closest('.tune,#track')&&['Enter',' ','ArrowDown','PageDown'].includes(e.key))play();
 },true);
 document.addEventListener('touchend',e=>{
   if(!e.target.closest('.tune,#track'))play();
 },{passive:true});
 audio.volume=.08;audio.preload='none';audio.src=asset(c.audio);play();
 return ()=>{
   if(unavailable)return;
   rewind();
   if(!paused){audio.volume=.08;if(audio.paused)play();else fadeIn()}
 };
}
const restartSound=setupSong();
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
  tick();
  parchment.classList.add('unrolled');
  $('.paper').inert=false;
  pull.setAttribute('aria-expanded','true');
  if(document.activeElement===pull)$('.paper button').focus({preventScroll:true});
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

const midnight=Date.parse(wedding.date+'T00:00:00+05:30');
function tick(){
  const t=Math.ceil((midnight-Date.now())/1000);
  if(t<=0){
    $('#clock').textContent=t>-86400?'Today is our wedding day!':'Thank you for celebrating with us.';
    $('#date p').hidden=true;
    return;
  }
  if(!document.hidden && !$('#date').hidden)$('#clock').innerHTML=[Math.floor(t/86400),Math.floor(t/3600)%24,Math.floor(t/60)%60,t%60]
    .map((v,i)=>'<div>'+String(v).padStart(2,'0')+'<small>'+['Days','Hours','Minutes','Seconds'][i]+'</small></div>').join('');
  clearTimeout(clockTimeout);clockTimeout=setTimeout(tick,1000);
}
let clockTimeout;

function calendar(id){
  const stamp=d=>d.toISOString().replace(/[-:]/g,'').replace(/\.\d+Z/,'Z');
  const escape=s=>s.replace(/[\\,;]/g,'\\$&').replace(/\n/g,'\\n');
  const lines=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Alottt//Wedding//EN'];
  for(const e of events.filter(e=>id==='all'||e.id===id)){
    lines.push('BEGIN:VEVENT','UID:'+e.date+'-'+e.id+'-darshan-raksha@alottt.com',
      'DTSTAMP:'+stamp(new Date()),'SUMMARY:'+escape(names+' — '+e.title));
    if(e.start){
      const utc=(time,extra=0)=>stamp(new Date(Date.parse(e.date+'T'+time+':00+05:30')+extra));
      lines.push('DTSTART:'+utc(e.start));
      if(e.end)lines.push('DTEND:'+utc(e.end,e.end<e.start?86400000:0));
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

// The delay is set on each element, never on a container that blocks its controls.
for(const group of document.querySelectorAll('.ivory,.event .content,.destination,.date-text,footer')){
 const introDelay=group.matches('.ivory')?680:group.matches('footer')?1140:group.matches('.date-text')?130:group.classList.contains('content')?380:215;
 [...group.children].forEach((el,i)=>el.style.setProperty('--delay',introDelay+i*140+'ms'));
}
$('figcaption').style.setProperty('--delay','770ms');
$('#couple p').style.setProperty('--delay','1010ms');
