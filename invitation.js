'use strict';
// This resolver is replaced with an embedded asset table only for the single-file preview.
const asset = path => path;
const $ = selector => document.querySelector(selector);
const c=invitation,events=c.events,wedding=events.find(e=>e.id==='wedding');
const reception=events.find(e=>e.id==='reception');
const venueFor=e=>e.venue?e:c;
const names=c.groom+' & '+c.bride,place=c.venue+', '+c.city;
const format=(date,long=false)=>new Date(date+'T12:00:00').toLocaleDateString('en-GB',{
 day:'numeric',month:'long',year:'numeric',weekday:long?'long':undefined
});
const day=d=>+d.slice(-2);
const range=events[0].date.slice(0,7)===wedding.date.slice(0,7)
 ? day(events[0].date)+' & '+format(wedding.date)
 : format(events[0].date)+' – '+format(wedding.date);
const icon=id=>`<svg aria-hidden="true"><use href="#${id}"/></svg>`;
const directions=venue=>`<a class="action line" href="${venue.maps}" target="_blank" rel="noopener">Get directions${icon('ne')}</a>`;
const body=document.body,cover=$('#cover');
const pull=$('#pull'),parchment=$('.scroll'), intro=$('#invitation');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
if(navigator.hardwareConcurrency<=4||navigator.deviceMemory<=2||navigator.connection?.saveData)body.classList.add('economy');
const simple=()=>reduced.matches;

$('.landing h1').textContent=names;
$('.landing .city').textContent=place;
document.title=names+' · A Celebration of Love, Family & Forever';
document.querySelectorAll('.names').forEach(el=>el.textContent=names);
if($('.signature').textContent!==c.groom+'&'+c.bride)$('.signature').innerHTML=`<span>${c.groom}</span><i>&amp;</i><span>${c.bride}</span>`;
$('.cover-date').textContent=range;
$('.cover-place').textContent=c.city;
$('.ivory h2').innerHTML=`${c.groom} <i>&amp;</i> ${c.bride}`;
$('.family-date').textContent=range.replace(' & ',' – ')+' · '+c.city;
$('#date h2').textContent=range;

// One schedule drives the event times and calendar downloads.
function clockLabel(time){
 const [hour,minute]=time.split(':');
 return (+hour%12||12)+':'+minute+(+hour<12?' AM':' PM');
}
function eventTime(e){
 if(!e.start)return "Time to be confirmed";
 const at=clockLabel(e.start);
 if(e.end)return at+' – '+clockLabel(e.end)+' IST';
 return e.onwards ? at+' onwards' : at+' IST';
}
for(const e of events){
 const valid=value=>/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(value);
 if(!valid(e.start))e.start='';
 if(!e.start||!valid(e.end)||e.end===e.start)e.end='';
}
// The invitation itself is printed in each scene in index.html.
// Mirror any schedule edits in both the painting and the calendar download.
for(const s of document.querySelectorAll('main .event')){
 const e=events.find(item=>item.id===s.dataset.event);
 const when=format(e.date,true).replace(/^(\w+),? /,'$1, ');
 const hours=eventTime(e);
 const time=s.querySelector('time');
 time.dateTime=e.date+(e.start?'T'+e.start+':00+05:30':'');
 time.querySelector('.day').textContent=when;
 time.querySelector('.hour').textContent=(s.id==='wedding'?'Muhurtham · ':'')+hours;
 const venue=venueFor(e);
 const address=s.querySelector('address');
 s.querySelector('strong').textContent=address?venue.venue:place;
 if(address)address.textContent=venue.address;
 if(e===wedding||address)s.querySelector('.actions').insertAdjacentHTML('beforeend',directions(venue));
 // A single pass of foil catches the light after the calligraphy settles.
 const heading=s.querySelector('h2'),foil=document.createElement('span');
 foil.className='foil';foil.setAttribute('aria-hidden','true');
 foil.textContent=heading.textContent;
 heading.append(foil);
}
$('.destination h2').innerHTML=c.venue.replace(' Tree',' <em>Tree</em>');
$('.destination .town').textContent=c.city;
$('.destination address').textContent=c.address.replace(/\.?$/,'.');
$('.location').insertAdjacentHTML('afterbegin',directions(c));
document.querySelectorAll('[data-save]').forEach(b=>b.insertAdjacentHTML('afterbegin',icon('calendar')));
const sections=[...document.querySelectorAll('main section')];
// Use one native audio element. A pause is a persistent choice for this visit.
let musicPosition=()=>null,startMusic=()=>{};
function setupSong(){
 const link=new URL(c.song),song=$('#song'),button=$('#music');
 link.searchParams.set('t',c.startSeconds+'s');
 song.href=link.href;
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
 button.hidden=false;
 audio.onerror=fallback;
 audio.onplaying=()=>{audio.autoplay=false;indicate(true);fadeIn()};
 audio.onpause=()=>{clearInterval(fadeTimer);indicate(false)};
 audio.onended=()=>{rewind();play()};
 audio.loop=!Number(c.localStartSeconds);
 if(!audio.loop)audio.onloadedmetadata=rewind;
 button.onclick=()=>{
   paused=!audio.paused;
   if(paused){audio.autoplay=false;audio.pause()}else play();
 };
 document.addEventListener('click',e=>{
   if(!e.target.closest('.tune'))play();
 },true);
 document.addEventListener('keydown',e=>{
   if(!e.repeat&&!e.target.closest('.tune')&&['Enter',' ','ArrowDown','ArrowUp','ArrowRight','ArrowLeft','PageDown','PageUp'].includes(e.key))play();
 },true);
 document.addEventListener('touchend',e=>{
   if(!e.target.closest('.tune'))play();
 },{passive:true});
 // A real gesture may start playback even before the cover finishes loading.
 const gesture=e=>{if(!e.target.closest('.tune'))play()};
 document.addEventListener('pointerdown',gesture,{capture:true,passive:true});
 document.addEventListener('pointerup',gesture,{capture:true,passive:true});
 audio.preload='none';
 audio.setAttribute('playsinline','');
 audio.volume=.14;
 audio.src=asset(c.audio);
 startMusic=play;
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
    if(e.start){
      const description=(e===wedding?'Muhurtham · ':'')+eventTime(e)+(e.onwards&&!e.end?' (IST)':'');
      lines.push('DESCRIPTION:'+escape(description));
    }
    const venue=venueFor(e);
    lines.push('LOCATION:'+escape(venue.venue+', '+venue.address),'URL:'+venue.maps);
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
  const text=names+'\nWedding · '+range+' · '+place+'\nReception · '+format(reception.date)+' · '+reception.venue+', '+reception.city;
  if(navigator.share)try{await navigator.share({text,...(url?{url}:{})});return}catch(err){if(err.name==='AbortError')return}
  copy(url||text+'\nWedding map · '+c.maps+'\nReception map · '+reception.maps,url?'Invitation link copied':'Invitation details copied');
};

// The delay is set on each element, never on a container that blocks its controls.
for(const group of document.querySelectorAll('.ivory,.event .content,.destination,.date-text,footer')){
 const introDelay=group.matches('.ivory')?680:group.matches('footer')?370:group.matches('.date-text')?130:group.classList.contains('content')?380:215;
 [...group.children].forEach((el,i)=>el.style.setProperty('--delay',introDelay+i*140+'ms'));
}
document.querySelectorAll('#couple .content>*').forEach((el,i)=>el.style.setProperty('--delay',440+195*i+'ms'));
