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
const bride=invitation.couple.brideName||'Raksha';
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
const SCENE_LOCK_MS=820;
const TRANSITION_SETTLE_MS=860;
const WHEEL_TRIGGER=72;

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
  return <div className="act arrival-act"><img className="hero-logo" src="/media/brand/darshan-raksha-mark.webp" alt="Darshan Raksha" fetchPriority="high"/><p className="eyebrow">THE WEDDING CELEBRATION OF</p><h1>{leadName} <em>&amp;</em> {partnerName}</h1><div className="filigree">— ✥ —</div><p className="arrival-copy">Together with their families invite you to celebrate a beautiful new beginning.</p><div className="date-pair"><span><small>THE CELEBRATIONS</small><strong>21 FEB 2027</strong></span><i/><span><small>THE WEDDING</small><strong>22 FEB 2027</strong></span></div><p className="arrival-venue">{venue} <b>·</b> Bengaluru</p><button className="invitation-cta" onClick={next}>Open invitation <span>→</span></button></div>;
}

function Family(){
  return <div className="act family-act"><div className="invitation-aura" aria-hidden="true"><span>❋</span><span>✿</span><span>❋</span></div><div className="palm-arch"><div className="paper-content"><span className="eyebrow dark-label">WITH THE BLESSINGS OF BOTH FAMILIES</span><h2>{leadName}<em>&amp;</em>{partnerName}</h2><p>request the honour of your presence as they celebrate their wedding and begin a beautiful new chapter together.</p><div className="paper-date"><div>21 FEBRUARY 2027 <small>PRE-WEDDING CELEBRATIONS</small></div><div>22 FEBRUARY 2027 <small>THE WEDDING</small></div></div><h3>{venue}</h3><p className="paper-venue">Bengaluru · Ceremony timings to be announced</p></div></div></div>;
}

function Couple(){
  const photo=invitation.media.togetherPhoto;
  return <div className="act couple-act couple-editorial royal-couple">
    <div className="couple-heading"><span className="eyebrow">A SIGNATURE PORTRAIT EXPERIENCE</span><div className="heading-rule" aria-hidden="true">✧ — ✧</div><h2>One celebration.<br/><em>One forever.</em></h2><p>A grand keepsake portrait, styled like an heirloom invitation in itself.</p><div className="couple-signature">{leadName} <i>&amp;</i> {partnerName}</div></div>
    <figure className="couple-feature royal-portrait">
      <span className="portrait-crown" aria-hidden="true">❋</span>
      <span className="portrait-side-flourish flourish-left" aria-hidden="true">✿</span>
      <span className="portrait-side-flourish flourish-right" aria-hidden="true">✿</span>
      <div className="portrait-plaque"><span>THE COUPLE</span><strong>{leadName} <i>&amp;</i> {partnerName}</strong></div>
      <div className="portrait-border"><div className="couple-photo-window">
        {photo?<img src={asset(photo)} alt={`${leadName} and ${partnerName} together`} style={{objectPosition:invitation.media.photoFocalPoints.together}}/>:<div className="couple-photo-placeholder" role="img" aria-label="Space reserved for a single couple photograph"><span className="portrait-initials">D <i>&amp;</i> R</span><span className="placeholder-divider">✦</span><span className="placeholder-label">A BESPOKE COUPLE PORTRAIT</span><span className="placeholder-instruction">Your signature photograph will live here</span></div>}
      </div></div>
      <figcaption><span>AN HEIRLOOM PORTRAIT</span><strong>{leadName} <i>&amp;</i> {partnerName}</strong><span>FEBRUARY · 2027 · BENGALURU</span></figcaption>
      <span className="portrait-bottom-mark" aria-hidden="true">❧</span>
    </figure>
  </div>;
}

function Venue({share,start}:{share:()=>void;start:()=>void}){
  return <div className="act venue-act"><div className="venue-accent">✧</div><span className="eyebrow">WHERE WE COME TOGETHER</span><h2>{venue}</h2><p className="venue-city">Bengaluru</p><p className="venue-note">A setting for the moments we will remember, surrounded by those who mean the most.</p><address>88, Avalahalli, Anjanapura Post, JP Nagar 9th Phase, Kanakapura Road, Bengaluru, Karnataka 560108</address><div className="venue-links">{locationUrl&&<a className="invitation-cta" href={locationUrl} target="_blank" rel="noreferrer">View directions <span>↗</span></a>}<button className="invitation-cta alt" onClick={()=>downloadICS(sortedEvents,invitation.wedding.timeZone)}>Add to calendar <span>↗</span></button><button className="invitation-cta alt" onClick={share}>Share invitation <span>↗</span></button><button className="invitation-cta alt" onClick={start}>Beginning <span>↑</span></button></div></div>;
}

function BackgroundMusic({enabled}:{enabled:boolean}){
  if(!enabled || !musicEmbed)return null;
  return <div className="bg-music-holder" aria-hidden="true"><iframe key={musicEmbed} title="Background wedding song" src={musicEmbed} allow="autoplay; encrypted-media; picture-in-picture" referrerPolicy="strict-origin-when-cross-origin"/></div>;
}

function Atmosphere(){return <div className="atmosphere" aria-hidden="true"><span className="floral-sway floral-left"/><span className="floral-sway floral-right"/><span className="bloom-glow bloom-left"/><span className="bloom-glow bloom-right"/>{Array.from({length:6},(_,i)=><span key={i} className={'floating-petal petal-'+i}>✿</span>)}<span className="light-glimmer light-one"/><span className="light-glimmer light-two"/></div>}

function Bg({scene}:{scene:Scene}){
  return <div className="background-host"><picture className="bg-layer bg-current"><source media="(max-width:700px)" srcSet={asset('/media/new-scenes/'+scene+'-mobile.webp')}/><img src={asset('/media/new-scenes/'+scene+'-desktop.webp')} alt=""/></picture><div className={'bg-tonal bg-'+scene}/></div>;
}

export default function App(){
  const [index,setIndex]=useState(()=>{if(typeof window==='undefined')return 0;const n=Number(new URLSearchParams(location.search).get('scene'));return Number.isFinite(n)&&n>=0&&n<scenes.length?n:0});
  const [prior,setPrior]=useState<Scene|null>(null);
  const [motionDirection,setMotionDirection]=useState<'forward'|'reverse'>('forward');
  const [message,setMessage]=useState('');
  const [musicEnabled,setMusicEnabled]=useState(true);

  const cooldown=useRef(0),sum=useRef(0),touch=useRef<{x:number;y:number}|null>(null),clear=useRef<ReturnType<typeof setTimeout>|null>(null);
  const scene=scenes[index];
  useEffect(()=>{
    const next=scenes[index+1];if(!next)return;
    const mobile=window.matchMedia('(max-width:700px)').matches;
    const image=new Image();image.decoding='async';image.src=`/media/new-scenes/${next}-${mobile?'mobile':'desktop'}.webp`;
  },[index]);
  // Keep the active chapter visible in the existing single navigation strip on mobile.
  useEffect(()=>{
    const strip=document.querySelector<HTMLElement>('.chapter-items');
    const active=strip?.querySelector<HTMLElement>('button.selected');
    if(!strip || !active)return;
    const a=active.getBoundingClientRect(), b=strip.getBoundingClientRect();
    const left=strip.scrollLeft+(a.left-b.left)-(strip.clientWidth-active.clientWidth)/2;
    strip.scrollTo({left:Math.max(0,left),behavior:'auto'});
  },[index]);

  const change=useCallback((next:number,forcedDirection?:'forward'|'reverse')=>{
    const clamped=Math.min(scenes.length-1,Math.max(0,next));
    if(clamped===index || Date.now()-cooldown.current<SCENE_LOCK_MS)return;
    setMotionDirection(forcedDirection || (clamped>index?'forward':'reverse'));
    setPrior(scenes[index]);
    setIndex(clamped);
    sum.current=0;cooldown.current=Date.now();
    if(clear.current)clearTimeout(clear.current);
    clear.current=setTimeout(()=>setPrior(null),TRANSITION_SETTLE_MS);
  },[index]);
  const step=useCallback((delta:number)=>{if(Date.now()-cooldown.current<SCENE_LOCK_MS)return;change(index+delta)},[change,index]);
  const share=useCallback(async()=>{
    const url=invitation.website.siteUrl || location.origin+location.pathname;
    try{
      if(navigator.share){await navigator.share({title:'Darshan & Raksha · Wedding Invitation',text:'21–22 February 2027 · The Tamarind Tree, Bengaluru',url});return}
      await navigator.clipboard.writeText(url);setMessage('Invitation link copied');
    }catch{setMessage('Share this invitation using your browser')}
  },[]);
  const toggleMusic=useCallback(()=>setMusicEnabled(v=>!v),[]);
  const beginInvitation=useCallback(()=>change(1),[change]);
  useEffect(()=>{if(!message)return;const t=setTimeout(()=>setMessage(''),2800);return()=>clearTimeout(t)},[message]);

  useEffect(()=>{function wheel(e:WheelEvent){if((e.target as HTMLElement)?.closest('iframe,video'))return;e.preventDefault();if(Math.abs(e.deltaY)<3)return;sum.current+=e.deltaY;if(Math.abs(sum.current)>=WHEEL_TRIGGER){const dir=sum.current>0?1:-1;sum.current=0;step(dir)}}function key(e:KeyboardEvent){if((e.target as HTMLElement)?.closest('input,textarea,iframe,video'))return;if(['ArrowDown','ArrowRight','PageDown'].includes(e.key)){e.preventDefault();step(1)}if(['ArrowUp','ArrowLeft','PageUp'].includes(e.key)){e.preventDefault();step(-1)}if(e.key==='Home'){e.preventDefault();change(0)}if(e.key==='End'){e.preventDefault();change(scenes.length-1)}}window.addEventListener('wheel',wheel,{passive:false});window.addEventListener('keydown',key);return()=>{window.removeEventListener('wheel',wheel);window.removeEventListener('keydown',key)}} ,[step,change]);

  const renderScene=useCallback((current:Scene)=>
    current==='arrival'?<Arrive next={beginInvitation}/>:
    current==='invitation'?<Family/>:
    current==='couple'?<Couple/>:
    current==='venue'?<Venue start={()=>change(0)} share={share}/>:
    <Ceremony scene={current as 'haldi'|'mehendi'|'bangles'|'sangeet'|'wedding'}/> ,
    [beginInvitation,change,share]
  );
  const element=useMemo(()=>renderScene(scene),[scene,renderScene]);
  const previousElement=useMemo(()=>prior?renderScene(prior):null,[prior,renderScene]);

  return <div className={'sangam-app motion-'+motionDirection+' active-'+scene} onTouchStart={e=>{if(e.touches.length===1)touch.current={x:e.touches[0].clientX,y:e.touches[0].clientY}}} onTouchEnd={e=>{const t=touch.current;touch.current=null;if(!t)return;const dy=t.y-e.changedTouches[0].clientY,dx=t.x-e.changedTouches[0].clientX;if(Math.abs(dy)>65&&Math.abs(dy)>Math.abs(dx)*1.15)step(dy>0?1:-1)}}>
    <main className="reels-world" aria-label="Wedding invitation experience">
      {prior&&<section className={'reel-slide scene-'+prior+' reel-leaving'} key={'previous-'+prior} aria-hidden="true">
        <Bg scene={prior}/><Atmosphere/>
        <div className="cinema-stage"><div className="stage-inner">{previousElement}</div></div>
      </section>}
      <section className={'reel-slide scene-'+scene+' '+(prior?'reel-entering':'reel-settled')} key={scene}>
        <Bg scene={scene}/><Atmosphere/>
        <div className="cinema-stage"><div className="stage-inner">{element}</div>{index===0&&<span className="scroll-discovery" aria-hidden="true">SCROLL OR SWIPE UP <span>↑</span></span>}</div>
      </section>
    </main>
    <header className="topline"><button className="brand" onClick={()=>change(0)} title="Back to beginning"><img src="/media/brand/darshan-raksha-mark.webp" alt="Darshan Raksha"/></button><span className="top-caption">A WEDDING INVITATION</span><div className="top-actions"><button className="sound-link" onClick={toggleMusic} aria-label={musicEnabled?'Mute wedding song':'Play wedding song from 20 seconds'}>{musicEnabled?'MUSIC ON':'MUSIC OFF'}</button><button className="share-link" onClick={share}>SHARE ↗</button></div></header>
    <nav className="chapter-nav" aria-label="Wedding invitation chapters"><button className="nav-arrow" disabled={index===0} onClick={()=>change(index-1)} aria-label="Previous chapter">‹</button><div className="chapter-items">{scenes.map((s,i)=><button key={s} onClick={()=>change(i)} className={scene===s?'selected':''} aria-label={'Go to '+titles[s]} aria-current={scene===s?'step':undefined}><Glyph type={s}/><span>{titles[s]}</span></button>)}</div><button className="nav-arrow" disabled={index===scenes.length-1} onClick={()=>change(index+1)} aria-label="Next chapter">›</button></nav>
    {scene==='venue'&&<a className="alottt-credit" href="https://alottt.com" target="_blank" rel="noopener noreferrer"><span className="credit-line"></span><strong>AN INVITATION EXPERIENCE BY <b>Alottt</b><small>alottt.com ↗</small></strong><span className="credit-line"></span></a>}
    <BackgroundMusic enabled={musicEnabled}/>
    {message&&<div className="toast" role="status">{message}</div>}
  </div>;
}
