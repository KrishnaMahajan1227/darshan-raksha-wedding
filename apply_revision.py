from pathlib import Path
from PIL import Image
p=Path('/mnt/data/wedding_work'); a=p/'src/App.tsx'; s=a.read_text()
s=s.replace("type Scene='arrival'|'invitation'|'couple'|'film'|'haldi'", "type Scene='arrival'|'invitation'|'couple'|'haldi'")
s=s.replace("'couple','film','haldi'", "'couple','haldi'")
s=s.replace("film:'Our Film',", "")
start=s.index('const youtube='); end=s.index('function Glyph(',start)
s=s[:start]+'''const backgroundSongUrl=invitation.media.backgroundSongYoutubeUrl;
const backgroundSongStart=invitation.media.backgroundSongStartSeconds;
const musicVideoId=(()=>{try{const u=new URL(backgroundSongUrl);return u.searchParams.get('v')||''}catch{return ''}})();
const musicEmbed=musicVideoId ? `https://www.youtube-nocookie.com/embed/${musicVideoId}?autoplay=1&start=${backgroundSongStart}&playsinline=1&rel=0&controls=0&loop=1&playlist=${musicVideoId}` : '';

'''+s[end:]
s=s.replace('<div className="monogram" aria-label="D and R">D <span>✧</span> R</div>', '<img className="hero-logo" src="/media/brand/darshan-raksha-mark.webp" alt="Darshan Dr. Raksha" fetchPriority="high"/>')
s=s.replace('<div className="small-seal">✥</div>', '<img className="paper-seal" src="/media/brand/darshan-raksha-mark.webp" alt="Darshan Dr. Raksha"/>')
start=s.index('function Film(){');end=s.index('function Venue(',start);s=s[:start]+s[end:]
s=s.replace("    current==='film'?<Film/>:\n",'')
s=s.replace('<button className="brand" onClick={()=>change(0)} title="Back to beginning">D <span>·</span> R</button>', '<button className="brand" onClick={()=>change(0)} title="Back to beginning"><img src="/media/brand/darshan-raksha-mark.webp" alt="Darshan Dr. Raksha"/></button>')
s=s.replace('    <BackgroundMusic enabled={musicEnabled}/>', '''    {scene==='venue'&&<a className="alottt-credit" href="https://alottt.com" target="_blank" rel="noopener noreferrer"><span>CRAFTED WITH CARE</span><strong>Designed by <b>Alottt</b></strong><span aria-hidden="true">↗</span></a>}
    <BackgroundMusic enabled={musicEnabled}/>''')
s=s.replace("  useEffect(()=>{if(autoPaused)return;const timer=setTimeout(()=>change(index===scenes.length-1?0:index+1,'forward'),5800);return()=>clearTimeout(timer)},[autoPaused,index,change]);",'')
s=s.replace("  const [autoPaused,setAutoPaused]=useState(false);",'')
s=s.replace(' onPointerDown={()=>setAutoPaused(true)} onPointerUp={()=>setAutoPaused(false)} onPointerCancel={()=>setAutoPaused(false)}','')
s=s.replace('setAutoPaused(true);','').replace('setAutoPaused(false);','')
# preload next image, without loading all full-res assets upfront
needle='  const scene=scenes[index];'
s=s.replace(needle,needle+'''
  useEffect(()=>{
    const next=scenes[index+1];if(!next)return;
    const mobile=window.matchMedia('(max-width:700px)').matches;
    const image=new Image();image.decoding='async';image.src=`/media/new-scenes/${next}-${mobile?'mobile':'desktop'}.webp`;
  },[index]);''')
a.write_text(s)
css=p/'src/styles.css'; c=css.read_text();c+='''
/* 2026 bespoke invitation revision — use the reference scalloped temple-folio silhouette. */
.family-act .palm-arch{clip-path:none!important;aspect-ratio:600 / 790;width:min(540px, min(94vw, 62dvh * 600 / 790));max-width:none;min-height:0;padding:0;background:transparent url('/media/brand/scalloped-folio.svg') center / 100% 100% no-repeat;box-shadow:none;filter:drop-shadow(0 22px 26px rgba(14,7,3,.64));display:flex;justify-content:center;align-items:center;isolation:isolate}
.family-act .palm-arch:before,.family-act .palm-arch:after{display:none}
.family-act .paper-content{width:76%;max-width:405px;padding:0 0 1%;color:#523528;display:flex;align-items:center;justify-content:center;flex-direction:column;gap:clamp(5px,1.1dvh,12px)}
.family-act .paper-content .dark-label{font-size:clamp(7px,.75vw,9px);letter-spacing:.19em;color:#9d7548}
.family-act .paper-seal{width:clamp(80px, 10vw, 116px);height:auto;object-fit:contain;margin:0 auto -5px;filter:contrast(1.1)}
.family-act .paper-content h2{font-size:clamp(50px,5.3vw,77px);line-height:.76;margin:5px auto 3px;color:#6b302e}
.family-act .paper-content h2 em{font-size:.53em;margin:9px auto 7px;color:#ba8a52}
.family-act .paper-content>p{font-size:clamp(16px,1.65vw,21px);line-height:1.16;max-width:32ch}
.family-act .paper-date{margin:6px auto 0;padding:10px 0;gap:11px;width:100%;font-size:clamp(13px,1.5vw,18px)}
.family-act .paper-date small{font-size:clamp(6px,.6vw,8px);letter-spacing:.07em}
.family-act .paper-content h3{margin:2px auto 0;font-size:clamp(20px,2vw,26px);color:#713e2c}
.family-act .paper-content .paper-venue{font-size:clamp(8px,.75vw,10px);margin:0}
.hero-logo{display:block;width:clamp(150px,19vw,260px);height:clamp(106px,13vw,179px);object-fit:contain;filter:drop-shadow(0 12px 19px #18080c9c);margin:0 auto 6px}
.topline .brand{width:90px;height:62px;display:flex;align-items:center;padding:0;border:0}
.topline .brand img{display:block;width:78px;height:55px;object-fit:contain}
.alottt-credit{z-index:9;position:fixed;bottom:107px;left:0;right:0;min-height:39px;display:flex;align-items:center;justify-content:center;gap:12px;background:linear-gradient(90deg,#20130fee,#5f3925ee,#21140fee);border-top:1px solid #caa47855;color:#ead4b4;letter-spacing:.1em;font-size:10px;text-shadow:none;text-decoration:none;transition:background .2s}
.alottt-credit span:first-child{opacity:.65;letter-spacing:.2em;font-size:8px}
.alottt-credit strong{font-weight:500}
.alottt-credit b{font-family:'Marcellus',serif;font-size:15px;letter-spacing:.025em;color:#fff0d6}
.alottt-credit:hover{background:#5b3927}
@media(max-width:700px){
 .family-act .palm-arch{width:min(96vw, 51dvh * 600 / 790);aspect-ratio:600/790;padding:0}
 .family-act .paper-content{width:77%;gap:clamp(3px,.7dvh,7px)}
 .family-act .paper-content .dark-label{font-size:6.7px;letter-spacing:.1em;line-height:1.2}
 .family-act .paper-seal{width:clamp(60px,18vw,95px);margin:0 auto -5px}
 .family-act .paper-content h2{font-size:clamp(36px, 11vw, 56px);margin:0;line-height:.77}
 .family-act .paper-content h2 em{margin:6px 0 5px}
 .family-act .paper-content>p{font-size:clamp(12px,3.8vw,17px);line-height:1.1}
 .family-act .paper-date{padding:7px 0;margin:2px 0 0;gap:5px;font-size:clamp(10px,3vw,14px)}
 .family-act .paper-date small{font-size:6px;letter-spacing:0}
 .family-act .paper-content h3{font-size:clamp(16px,5vw,22px);margin:1px 0 0}
 .family-act .paper-content .paper-venue{font-size:7px;line-height:1.2}
 .hero-logo{width:clamp(125px,37vw,175px);height:clamp(95px,24vw,127px);margin-bottom:2px}
 .topline .brand{width:65px;height:52px}.topline .brand img{width:64px;height:46px}
 .alottt-credit{bottom:96px;min-height:35px;gap:8px;font-size:9px}.alottt-credit span:first-child{font-size:7px}.alottt-credit b{font-size:13px}
}
@media(max-width:390px) and (max-height:780px){.family-act .palm-arch{width:min(94vw, 54dvh * 600 / 790)}.family-act .paper-content{gap:3px}.family-act .paper-seal{width:62px}.family-act .paper-content h2{font-size:39px}.family-act .paper-content>p{font-size:12px}.family-act .paper-date{padding:5px 0}.family-act .paper-content h3{font-size:17px}.hero-logo{width:125px;height:85px}}
@media(max-height:650px) and (min-width:701px){.family-act .palm-arch{width:min(430px, 65dvh * 600 / 790)}.family-act .paper-content{gap:4px}.family-act .paper-seal{width:80px}.family-act .paper-content h2{font-size:46px}.family-act .paper-content>p{font-size:15px}.family-act .paper-date{padding:5px 0}.family-act .paper-content h3{font-size:19px}}
''';css.write_text(c)
brand=p/'public/media/brand';brand.mkdir(parents=True,exist_ok=True)
im=Image.open('/mnt/data/Asset 1@4x(2).webp').convert('RGBA');alpha=im.getchannel('A');bbox=alpha.getbbox();im=im.crop(bbox);im.thumbnail((650,650));im.save(brand/'darshan-raksha-mark.webp',format='WEBP',quality=90,method=6)
# bespoke silhouette with symmetrical Victorian/Indian folio scallops matching user reference
shape='M300 26 C315 48 332 62 350 65 C379 65 389 55 402 64 C430 62 449 73 459 90 C487 84 504 99 505 117 C539 114 553 135 548 164 C578 171 584 197 580 227 C576 267 581 289 594 321 C580 333 573 345 570 357 C578 380 583 402 593 423 C580 439 576 451 579 476 C582 499 580 552 574 584 C569 617 556 633 540 638 C544 667 525 683 506 686 C505 718 479 729 459 725 C446 748 419 754 398 746 C375 765 339 764 321 778 L300 802 L279 778 C258 764 225 765 202 746 C181 754 154 748 141 725 C121 729 95 718 94 686 C75 683 56 667 60 638 C44 633 31 617 26 584 C20 552 18 499 21 476 C24 451 20 439 7 423 C17 402 22 380 30 357 C27 345 20 333 6 321 C19 289 24 267 20 227 C16 197 22 171 52 164 C47 135 61 114 95 117 C96 99 113 84 141 90 C151 73 170 62 198 64 C211 55 221 65 250 65 C268 62 285 48 300 26 Z'
svg=f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 825" preserveAspectRatio="none"><defs><linearGradient id="p" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#fff5e6"/><stop offset=".52" stop-color="#f7e8d0"/><stop offset="1" stop-color="#e6d0ae"/></linearGradient><filter id="grain"><feTurbulence type="fractalNoise" baseFrequency=".56" numOctaves="2" seed="8" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/><feComponentTransfer><feFuncA type="linear" slope=".065"/></feComponentTransfer></filter></defs><path d="{shape}" fill="url(#p)" stroke="#bb9259" stroke-width="2.1"/><path d="{shape}" fill="#bd9d70" filter="url(#grain)" opacity=".55"/><path d="{shape}" fill="none" stroke="#fbf2dc" stroke-width="10" opacity=".7"/><path d="{shape}" fill="none" stroke="#a88150" stroke-width="1"/><g fill="none" stroke="#b9945f" stroke-width="1.45" opacity=".88"><path d="M245 91 Q300 119 355 91 M249 94 Q300 126 351 94"/><path d="M245 735 Q300 709 355 735 M250 737 Q300 703 350 737"/></g><g fill="#b28b56" opacity=".88" font-family="serif" text-anchor="middle"><text x="300" y="107" font-size="24">❧</text><text x="300" y="740" font-size="23" transform="rotate(180 300 733)">❧</text></g></svg>'''
(brand/'scalloped-folio.svg').write_text(svg)
# update check list
ck=p/'scripts/check.mjs';ct=ck.read_text().replace("'couple','film','haldi'","'couple','haldi'");ck.write_text(ct)
print('logo size',im.size,'revision complete')
