import React,{useCallback,useEffect,useMemo,useRef,useState} from 'react';
import {invitation,sortedEvents} from './config/invitation';
import type {Ceremony} from './config/invitation';
import {downloadICS,hasValidDate,googleCalendarUrl} from './lib/calendar';
import {showDate,showTime,safeMaps} from './lib/format';
import './styles.css';

type Scene='arrival'|'invitation'|'couple'|'haldi'|'mehendi'|'bangles'|'sangeet'|'wedding'|'venue';
const scenes:Scene[]=['arrival','invitation','couple','haldi','mehendi','bangles','sangeet','wedding','venue'];
const titles:Record<Scene,string>={arrival:'Welcome',invitation:'The Invitation',couple:'The Couple',haldi:'Haldi',mehendi:'Mehendi',bangles:'Bangle Ceremony',sangeet:'Sangeet',wedding:'The Wedding',venue:'The Venue'};
const sub:Record<'haldi'|'mehendi'|'bangles'|'sangeet'|'wedding',{eyebrow:string,line:string,copy:string,detail:string,mark:string}>= {
  haldi:{eyebrow:'THE TURMERIC INVITATION',line:'A golden beginning',copy:'A joyful gathering of turmeric, blessings and laughter as we begin the celebrations in warmth and gold.',detail:'Sunlit marigolds · turmeric · blessings',mark:'✺'},
  mehendi:{eyebrow:'THE BOTANICAL INVITATION',line:'Patterns of joy',copy:'An intimate celebration of henna, florals and beautiful conversations, marked with artistry, fragrance and joy.',detail:'Henna artistry · jasmine · garden',mark:'❧'},
  bangles:{eyebrow:'THE HEIRLOOM INVITATION',line:'Adorned with love',copy:'A cherished ceremony of adornment, affection and blessings, woven with family warmth and tradition.',detail:'Heirloom bangles · silk · affection',mark:'◎'},
  sangeet:{eyebrow:'THE MUSICAL EVENING',line:'An evening in rhythm',copy:'An evening of melody, movement and celebration as loved ones come together in music and festive spirit.',detail:'Music · rhythm · lamps',mark:'♫'},
  wedding:{eyebrow:'THE SACRED CEREMONY',line:'The beginning of forever',copy:'With the blessings of our families, we invite you to witness our wedding and the beginning of a new chapter together.',detail:'Family · vows · togetherness',mark:'✥'}
};
const bride=invitation.couple.brideName||'Dr. Raksha';
const groom=invitation.couple.groomName||'Darshan';
const leadName=groom;
const partnerName=bride;
const venue=invitation.wedding.weddingVenue || 'The Tamarind Tree';
const locationUrl=safeMaps(invitation.wedding.weddingMapsUrl);
const getEvent=(id:string)=>sortedEvents.find(e=>e.id===id)!;
const asset=(p:string)=> (typeof window!=='undefined' && (window as any).__assetMap?.[p]) || p;
const backgroundSongUrl=invitation.media.backgroundSongYoutubeUrl;
const backgroundSongStart=invitation.media.backgroundSongStartSeconds;
const musicVideoId=(()=>{try{const u=new URL(backgroundSongUrl);return u.searchParams.get('v')||''}catch{return ''}})();
const musicEmbed=musicVideoId ? `https://www.youtube-nocookie.com/embed/${musicVideoId}?autoplay=1&start=${backgroundSongStart}&playsinline=1&rel=0&controls=0&loop=1&playlist=${musicVideoId}` : '';
function Glyph({type}:{type?:string}){
  return <span className="glyph" aria-hidden="true">{type==='haldi'?'✺':type==='mehendi'?'❧':type==='bangles'?'◎':type==='sangeet'?'♫':type==='wedding'?'✥':'✧'}</span>;
}

function EventInfo({event}:{event:Ceremony}){
  const available=hasValidDate(event);
  const url=safeMaps(event.mapsUrl);
  return <div className="event-info-wrap"><div className="details-inline"><span><small>DATE</small><strong>{showDate(event.date)}</strong></span><span><small>TIME</small><strong>{showTime(event)}</strong></span>{event.id==='wedding'&&<span><small>PLACE</small><strong>{event.venue || venue}</strong></span>}</div><div className="ceremony-links"><button disabled={!available} onClick={()=>downloadICS([event],invitation.wedding.timeZone)} title={!available?'Available after a date is added':'Save to calendar'}>Add to calendar <b>↗</b></button>{available&&<a target="_blank" rel="noreferrer" href={googleCalendarUrl(event,invitation.wedding.timeZone)}>Google Calendar ↗</a>}{event.id==='wedding'&&url&&<a target="_blank" rel="noreferrer" href={url}>Directions <b>↗</b></a>}</div></div>;
}

function Ceremony({scene}:{scene:'haldi'|'mehendi'|'bangles'|'sangeet'|'wedding'}){
  const e=getEvent(scene),m=sub[scene];
  const showOrnament=scene!=='bangles'&&scene!=='sangeet';
  return <div className={'act ceremony-act ceremony-'+scene}>{showOrnament&&<div className="ceremony-ornament" aria-hidden="true"><span>{m.mark}</span><i/></div>}<div className="ceremony-copy"><span className="eyebrow">{scene==='wedding'?'22 FEBRUARY 2027 · THE WEDDING':'21 FEBRUARY 2027 · THE CELEBRATIONS'}</span><span className="eyebrow secondary">{m.eyebrow}</span><h2>{scene==='wedding'?<span className="wedding-names"><span>{leadName}</span><em>&amp;</em><span>{partnerName}</span></span>:e.title}</h2><p className="scriptline">{m.line}</p><p className="bodycopy">{m.copy}</p><EventInfo event={e}/></div></div>;
}

function Arrive({next}:{next:()=>void}){
  return <div className="act arrival-act"><img className="hero-logo" src={asset("/media/brand/darshan-raksha-mark.webp")} alt="Darshan Dr. Raksha" fetchPriority="high"/><p className="eyebrow">THE WEDDING CELEBRATION OF</p><h1>{leadName} <em>&amp;</em> {partnerName}</h1><div className="filigree">— ✥ —</div><p className="arrival-copy">Together with their families invite you to celebrate a beautiful new beginning.</p><div className="date-pair"><span><small>THE CELEBRATIONS</small><strong>21 FEB 2027</strong></span><i/><span><small>THE WEDDING</small><strong>22 FEB 2027</strong></span></div><p className="arrival-venue">{venue} <b>·</b> Bengaluru</p><button className="invitation-cta" onClick={next}>Open invitation <span>→</span></button></div>;
}

function Family(){
  return <div className="act family-act"><div className="palm-arch"><div className="paper-content"><span className="eyebrow dark-label">WITH THE BLESSINGS OF BOTH FAMILIES</span><h2>{leadName}<em>&amp;</em>{partnerName}</h2><p>request the honour of your presence as they celebrate their wedding and begin a beautiful new chapter together.</p><div className="paper-date"><div>21 FEBRUARY 2027 <small>PRE-WEDDING CELEBRATIONS</small></div><div>22 FEBRUARY 2027 <small>THE WEDDING</small></div></div><h3>{venue}</h3><p className="paper-venue">Bengaluru · Ceremony timings to be announced</p></div></div></div>;
}

// Engraved corner ornament, drawn as vector geometry (not an image overlay).
function Engraving({className}:{className:string}){
  return <svg className={className} viewBox="0 0 100 100" fill="none" aria-hidden="true"><g stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round"><path d="M5 96V16Q5 5 16 5H96 M12 90V23Q12 12 23 12H90 M19 76V37Q19 19 37 19H76 M7 65C26 57 42 41 55 7 M12 47C33 48 45 34 43 15 M22 65C43 53 58 32 70 12 M28 29C45 28 47 43 35 46C25 49 22 37 29 34 M48 24C62 32 73 24 73 13 M24 48C31 63 24 76 13 75"/><path d="M33 33Q33 22 43 22Q44 32 33 33Z M47 46Q47 33 61 33Q60 46 47 46Z M23 71Q37 65 35 53Q23 57 23 71Z M71 23Q64 13 54 15Q55 26 71 23Z"/><circle cx="10" cy="10" r="2.5" fill="currentColor"/><circle cx="38" cy="38" r="2" fill="currentColor"/></g></svg>
}
function Couple(){
  const photo=invitation.media.togetherPhoto;
  return <div className="act portrait-chapter">
    <article className="keepsake-spread" aria-label="The couple">
      <figure className="keepsake-photo">
        <div className="keepsake-mat"><div className="keepsake-window">
          {photo?<img src={asset(photo)} alt={`${leadName} and ${partnerName} together`} style={{objectPosition:invitation.media.photoFocalPoints.together}}/>:<div className="keepsake-placeholder" role="img" aria-label="Couple portrait placeholder"><svg viewBox="0 0 120 130" fill="none" aria-hidden="true"><g stroke="currentColor" strokeWidth=".9"><path d="M12 122V49C12 22 41 16 60 5C79 16 108 22 108 49V122Z M18 116V50C18 28 42 21 60 12C78 21 102 28 102 50V116Z"/><circle cx="47" cy="59" r="11"/><circle cx="74" cy="59" r="11"/><path d="M27 103V91C27 77 37 73 47 73C57 73 64 80 64 89V103 M56 103V89C56 80 64 73 74 73C85 73 94 79 94 91V103 M25 105H96"/></g></svg><span>COUPLE PORTRAIT</span></div>}
        </div><Engraving className="engraving e-tl"/><Engraving className="engraving e-tr"/><Engraving className="engraving e-bl"/><Engraving className="engraving e-br"/></div>
      </figure>
      <div className="keepsake-letter"><Engraving className="engraving e-tl"/><Engraving className="engraving e-tr"/><Engraving className="engraving e-bl"/><Engraving className="engraving e-br"/><span className="keepsake-kicker">THE COUPLE</span><div className="keepsake-lotus" aria-hidden="true"><svg viewBox="0 0 130 52" fill="none"><g stroke="currentColor" strokeWidth="1.1"><path d="M65 40C42 27 51 12 65 2C79 12 88 27 65 40ZM65 40C35 43 23 23 26 10C45 10 60 24 65 40ZM65 40C95 43 107 23 104 10C85 10 70 24 65 40ZM65 40C38 55 16 39 5 27C27 22 45 30 65 40ZM65 40C92 55 114 39 125 27C103 22 85 30 65 40Z M45 50H85"/></g></svg></div><h2>{leadName}<em>&amp;</em>{partnerName}</h2><div className="keepsake-rule"/><p>Two lives, one promise.<br/>A lifetime of moments together.</p><span className="keepsake-date">22 FEBRUARY 2027</span></div>
    </article>
  </div>;
}

function Venue({share,start}:{share:()=>void;start:()=>void}){
  return <div className="act venue-act"><div className="venue-accent">✧</div><span className="eyebrow">WHERE WE COME TOGETHER</span><h2>{venue}</h2><p className="venue-city">Bengaluru</p><p className="venue-note">A setting for the moments we will remember, surrounded by those who mean the most.</p><address>88, Avalahalli, Anjanapura Post, JP Nagar 9th Phase, Kanakapura Road, Bengaluru, Karnataka 560108</address><div className="venue-links">{locationUrl&&<a className="invitation-cta" href={locationUrl} target="_blank" rel="noreferrer">View directions <span>↗</span></a>}<button className="invitation-cta alt" onClick={()=>downloadICS(sortedEvents,invitation.wedding.timeZone)}>Add to calendar <span>↗</span></button><button className="invitation-cta alt" onClick={share}>Share invitation <span>↗</span></button><button className="invitation-cta alt" onClick={start}>Beginning <span>↑</span></button></div></div>;
}

function BackgroundMusic({enabled}:{enabled:boolean}){
  if(!enabled || !musicEmbed)return null;
  return <div className="bg-music-holder" aria-hidden="true"><iframe key={musicEmbed} title="Background wedding song" src={musicEmbed} allow="autoplay; encrypted-media; picture-in-picture" referrerPolicy="strict-origin-when-cross-origin"/></div>;
}

// One persistent, edge-weighted petal layer. No extra image, filters or per-frame JS.
function RoyalAtmosphere(){
  return <div className="royal-atmosphere" aria-hidden="true">
    {Array.from({length:6},(_,i)=><span key={i} className={'royal-petal royal-petal-'+i}/>)}
  </div>;
}

// Keep real picture nodes mounted after loading. The outgoing image stays visible
// until its replacement is decoded; chapter navigation itself never waits.
function Backdrop({index}:{index:number}){
  const [requested,setRequested]=useState<Set<number>>(()=>new Set([index]));
  const [ready,setReady]=useState<Set<number>>(()=>new Set());
  const [failed,setFailed]=useState<Set<number>>(()=>new Set());
  const [shown,setShown]=useState({current:index,previous:-1});
  useEffect(()=>{setRequested(old=>old.has(index)?old:new Set([...old,index]));},[index]);
  useEffect(()=>{if(ready.has(index))setShown(old=>old.current===index?old:{current:index,previous:old.current});},[ready,index]);
  // Sequential warm-up uses the browser's responsive picture selection, not both variants.
  useEffect(()=>{
    if(!ready.has(index)&&!failed.has(index))return;
    if([...requested].some(i=>!ready.has(i)&&!failed.has(i)))return;
    const order=scenes.map((_,i)=>i).sort((a,b)=>Math.abs(a-index)-Math.abs(b-index)||b-a);
    const next=order.find(i=>!requested.has(i));
    if(next===undefined)return;
    const t=setTimeout(()=>setRequested(old=>new Set([...old,next])),100);
    return()=>clearTimeout(t);
  },[ready,requested,failed,index]);
  const decoded=useCallback(async(i:number,img:HTMLImageElement)=>{
    try{await img.decode();}catch{if(!img.naturalWidth)return;}
    setReady(old=>old.has(i)?old:new Set([...old,i]));
  },[]);
  return <div className="backdrop-stack" aria-hidden="true">{scenes.map((scene,i)=>requested.has(i)&&<div key={scene} className={'backdrop-scene scene-'+scene+(shown.current===i?' backdrop-current':shown.previous===i?' backdrop-previous':'')}>
    <picture className="bg-layer"><source media="(max-width:700px)" srcSet={asset('/media/new-scenes/'+scene+'-mobile.webp')}/><img src={asset('/media/new-scenes/'+scene+'-desktop.webp')} alt="" decoding="async" fetchPriority={i===index?'high':'low'} onLoad={e=>void decoded(i,e.currentTarget)} onError={()=>setFailed(old=>new Set([...old,i]))}/></picture><div className={'bg-tonal bg-'+scene}/>
  </div>)}</div>;
}

export default function App(){
  const [index,setIndex]=useState(()=>{if(typeof window==='undefined')return 0;const n=Number(new URLSearchParams(location.search).get('scene'));return Number.isInteger(n)&&n>=0&&n<scenes.length?n:0});
  
  const [message,setMessage]=useState('');
  // Avoid an iframe/network request before an actual user gesture.
  const [musicEnabled,setMusicEnabled]=useState(false);

  const touch=useRef<{x:number;y:number;scroll:boolean}|null>(null);
  const activeIndex=useRef(index);
  const scene=scenes[index];
  // Keep the active chapter visible in the existing single navigation strip on mobile.
  useEffect(()=>{
    const strip=document.querySelector<HTMLElement>('.chapter-items');
    const active=strip?.querySelector<HTMLElement>('button.selected');
    if(!strip || !active)return;
    const a=active.getBoundingClientRect(), b=strip.getBoundingClientRect();
    const left=strip.scrollLeft+(a.left-b.left)-(strip.clientWidth-active.clientWidth)/2;
    strip.scrollTo({left:Math.max(0,left),behavior:'auto'});
  },[index]);

  const change=useCallback((next:number)=>{
    const clamped=Math.min(scenes.length-1,Math.max(0,next));
    if(clamped===activeIndex.current)return;
    activeIndex.current=clamped;
    setIndex(clamped);
  },[]);
  const step=useCallback((delta:number)=>change(activeIndex.current+delta),[change]);
  const share=useCallback(async()=>{
    const url=invitation.website.siteUrl || location.origin+location.pathname;
    try{
      if(navigator.share){await navigator.share({title:'Darshan & Dr. Raksha · Wedding Invitation',text:'21–22 February 2027 · The Tamarind Tree, Bengaluru',url});return}
      await navigator.clipboard.writeText(url);setMessage('Invitation link copied');
    }catch{setMessage('Share this invitation using your browser')}
  },[]);
  const toggleMusic=useCallback(()=>setMusicEnabled(v=>!v),[]);
  const beginInvitation=useCallback(()=>change(1),[change]);
  useEffect(()=>{if(!message)return;const t=setTimeout(()=>setMessage(''),2800);return()=>clearTimeout(t)},[message]);

  useEffect(()=>{
    let lastWheel=0, accumulated=0, consumed=false, direction=0;
    function wheel(e:WheelEvent){
      const origin=e.target as HTMLElement;
      if(origin?.closest('iframe,video,.chapter-items') || Math.abs(e.deltaX)>Math.abs(e.deltaY))return;
      const scrollArea=origin?.closest<HTMLElement>('.stage-inner');
      if(scrollArea && scrollArea.scrollHeight>scrollArea.clientHeight+5){
        const up=e.deltaY<0,atTop=scrollArea.scrollTop<=2,atBottom=scrollArea.scrollTop+scrollArea.clientHeight>=scrollArea.scrollHeight-2;
        if((up&&!atTop)||(!up&&!atBottom))return;
      }
      e.preventDefault();
      const now=performance.now(), d=Math.sign(e.deltaY);
      if(now-lastWheel>140 || d!==direction){consumed=false;accumulated=0;direction=d;}
      lastWheel=now;
      if(consumed)return;
      accumulated+=e.deltaY*(e.deltaMode===1?16:e.deltaMode===2?innerHeight:1);
      if(Math.abs(accumulated)>=45){consumed=true;step(accumulated>0?1:-1);}
    }
    function key(e:KeyboardEvent){
      if(e.repeat||(e.target as HTMLElement)?.closest('input,textarea,iframe,video'))return;
      if(['ArrowDown','ArrowRight','PageDown'].includes(e.key)){e.preventDefault();step(1)}
      else if(['ArrowUp','ArrowLeft','PageUp'].includes(e.key)){e.preventDefault();step(-1)}
      else if(e.key==='Home'){e.preventDefault();change(0)}
      else if(e.key==='End'){e.preventDefault();change(scenes.length-1)}
    }
    window.addEventListener('wheel',wheel,{passive:false});window.addEventListener('keydown',key);
    return()=>{window.removeEventListener('wheel',wheel);window.removeEventListener('keydown',key)};
  },[step,change]);

  const renderScene=useCallback((current:Scene)=>
    current==='arrival'?<Arrive next={beginInvitation}/>:
    current==='invitation'?<Family/>:
    current==='couple'?<Couple/>:
    current==='venue'?<Venue start={()=>change(0)} share={share}/>:
    <Ceremony scene={current as 'haldi'|'mehendi'|'bangles'|'sangeet'|'wedding'}/> ,
    [beginInvitation,change,share]
  );
  const element=useMemo(()=>renderScene(scene),[scene,renderScene]);

  return <div className={'sangam-app active-'+scene} onTouchStart={e=>{const target=e.target as HTMLElement;if(e.touches.length!==1||target.closest('button,a,.chapter-nav,.topline')){touch.current=null;return;}const area=target.closest<HTMLElement>('.stage-inner');touch.current={x:e.touches[0].clientX,y:e.touches[0].clientY,scroll:!!area&&area.scrollHeight>area.clientHeight+5};}} onTouchCancel={()=>{touch.current=null;}} onTouchEnd={e=>{const t=touch.current;touch.current=null;if(!t||t.scroll)return;const dy=t.y-e.changedTouches[0].clientY,dx=t.x-e.changedTouches[0].clientX;if(Math.abs(dy)>50&&Math.abs(dy)>Math.abs(dx)*1.15)step(dy>0?1:-1)}}>
    <main className="reels-world" aria-label="Wedding invitation experience">
      <Backdrop index={index}/>
      <section className={'reel-slide scene-'+scene+' reel-settled content-only'} key={scene}>
        <div className="cinema-stage"><div className="stage-inner">{element}</div>{index===0&&<span className="scroll-discovery" aria-hidden="true">SCROLL OR SWIPE UP <span>↑</span></span>}</div>
      </section>
      <RoyalAtmosphere/>
    </main>
    <header className="topline"><button className="brand" onClick={()=>change(0)} title="Back to beginning"><img src={asset("/media/brand/darshan-raksha-mark.webp")} alt="Darshan Dr. Raksha"/></button><span className="top-caption">A WEDDING INVITATION</span><div className="top-actions"><button className="sound-link" onClick={toggleMusic} aria-label={musicEnabled?'Mute wedding song':'Play wedding song from 20 seconds'}>{musicEnabled?'MUSIC ON':'MUSIC OFF'}</button><button className="share-link" onClick={share}>SHARE ↗</button></div></header>
    <nav className="chapter-nav" aria-label="Wedding invitation chapters"><button className="nav-arrow" disabled={index===0} onClick={()=>change(index-1)} aria-label="Previous chapter">‹</button><div className="chapter-items">{scenes.map((s,i)=><button key={s} onClick={()=>change(i)} className={scene===s?'selected':''} aria-label={'Go to '+titles[s]} aria-current={scene===s?'step':undefined}><Glyph type={s}/><span>{titles[s]}</span></button>)}</div><button className="nav-arrow" disabled={index===scenes.length-1} onClick={()=>change(index+1)} aria-label="Next chapter">›</button></nav>
    {scene==='venue'&&<a className="alottt-credit" href="https://alottt.com" target="_blank" rel="noopener noreferrer"><span className="credit-line"></span><strong>DESIGNED BY <b>Alottt</b><small>alottt.com ↗</small></strong><span className="credit-line"></span></a>}
    <BackgroundMusic enabled={musicEnabled}/>
    {message&&<div className="toast" role="status">{message}</div>}
  </div>;
}
