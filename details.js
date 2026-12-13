'use strict';
// Small engraved motifs share the same fine pen line on the paper and across the five rituals.
function device(id){
  const marks={
    haldi:'<path d="M9 23H51Q45 37 30 37T9 23ZM15 23C25 20 25 14 30 11C34 17 38 21 45 23M19 28Q30 33 41 28M23 39H37M30 4V7M17 11L20 14M43 11L40 14"/>',
    mehendi:'<path d="M52 8C33 2 12 9 12 25C12 44 38 42 38 27C38 17 22 17 22 26C22 33 32 32 31 26M48 8Q25 19 43 29Q50 36 56 25M46 12Q42 19 49 21Q55 22 53 17M7 35Q0 22 12 11M7 35Q4 28 10 24M21 12Q25 6 35 8"/>',
    bangles:'<circle cx="23" cy="23" r="15"/><circle cx="23" cy="23" r="12.5"/><circle cx="37" cy="23" r="15"/><circle cx="37" cy="23" r="12.5"/>',
    sangeet:'<path d="M6 24Q19 46 36 20T54 12Q54 23 35 13T17 22T35 35M23 20V6M28 18V3M33 15V6M37 12V8M10 17V30M14 12V35M18 27V38M43 25V32M48 22V35M53 24V30"/>',
    wedding:'<path d="M12 26Q30 43 48 26M10 24L50 24M17 40H43M24 39L27 34M36 39L33 34M30 22Q19 20 30 4Q29 9 34 13Q39 21 30 22ZM30 22Q27 18 31 15M15 13L20 17M45 13L40 17"/>',
    lotus:'<path d="M30 34Q15 22 30 5Q45 22 30 34ZM30 34Q12 34 13 12Q20 14 23 19M30 34Q48 34 47 12Q40 14 37 19M30 35Q8 38 3 22Q9 22 14 25M30 35Q52 38 57 22Q51 22 46 25M30 35V40M21 40H39M30 14V28"/>'
  };
  return `<svg class="device" viewBox="0 0 60 44" aria-hidden="true" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round" stroke-width="1.2">${marks[id]}</svg>`;
}

function lights(id){
  const points={
    invitation:[[24,61,12],[75,61,11],[11,64,12],[90,64,13]],
    haldi:[[52,56,24],[78,60,12]],mehendi:[[80,12,10]],
    bangles:[[33,60,11],[82,70,14],[46,68,6]],
    sangeet:[[11,52,18],[16,61,9],[37,63,13],[61,63,14],[96,74,10],[38,74,10]],
    wedding:[[50,47,16],[29,42,7],[71,42,7]]
  };
  return (points[id]||[]).map(([x,y,r],i)=>`<i style="left:${x}%;top:${y}%;width:${r}%;--i:${i}"></i>`).join('');
}

// A lobed miniature painting mount with a rope edge and ruby lotus settings.
function arch(){
 const rim='M200 27 Q236 5 275 40 Q329 27 344 78 Q385 85 381 136 L381 394 Q382 432 346 438 Q340 477 291 467 Q252 505 200 481 Q148 505 109 467 Q60 477 54 438 Q18 432 19 394 L19 136 Q15 85 56 78 Q71 27 125 40 Q164 5 200 27Z';
 const flower=Array.from({length:12},(_,i)=>`<path transform="rotate(${i*30})" d="M0 -3 Q-8 -11 0 -19 Q8 -11 0 -3Z" fill="url(#alloy)" stroke="#59310d" stroke-width=".6"/>`).join('');
 return `<svg viewBox="0 0 400 510">
 <defs><clipPath id="aperture" clipPathUnits="objectBoundingBox"><path d="${rim}" transform="scale(.0025 .001960784)"/></clipPath>
 <linearGradient id="alloy" x2=".72" y2="1"><stop stop-color="#91612e"/><stop offset=".22" stop-color="#fff5c9"/><stop offset=".39" stop-color="#ae6c23"/><stop offset=".55" stop-color="#ffdf83"/><stop offset=".8" stop-color="#a46420"/><stop offset="1" stop-color="#fff3bd"/></linearGradient>
 <radialGradient id="ruby" cx=".3" cy=".25" r=".75"><stop stop-color="#ffe2cb"/><stop offset=".25" stop-color="#bd3031"/><stop offset="1" stop-color="#40051a"/></radialGradient>
 <g id="jewel">${flower}<circle r="6" stroke="#ffdf98" stroke-width="2" fill="url(#ruby)"/></g></defs>
 <g fill="none"><path d="${rim}" stroke="#210803" stroke-width="22"/><path d="${rim}" stroke="url(#alloy)" stroke-width="20"/><path d="${rim}" stroke="#532410" stroke-width="13"/><path d="${rim}" stroke="url(#alloy)" stroke-width="11"/><path d="${rim}" stroke="#462414" stroke-width="7"/><path d="${rim}" stroke="url(#alloy)" stroke-width="5" stroke-linecap="round" stroke-dasharray=".1 6"/></g>
 <use href="#jewel" x="200" y="24"/><use href="#jewel" x="200" y="484"/>
 ${[[55,78],[345,78],[54,438],[346,438],[19,260],[381,260]].map(([x,y])=>`<use href="#jewel" transform="translate(${x} ${y}) scale(.74)"/>`).join('')}</svg>`;
}
function knocker(i){
 const gold='brass'+i;
 return `<svg class="knocker" viewBox="0 0 64 92"><defs><linearGradient id="${gold}" x2=".32" y2="1"><stop stop-color="#89612b"/><stop offset=".28" stop-color="#fff1aa"/><stop offset=".56" stop-color="#b17938"/><stop offset=".85" stop-color="#edc779"/><stop offset="1" stop-color="#693510"/></linearGradient></defs>
 <g fill="url(#${gold})" stroke="#50220c">${Array.from({length:16},(_,j)=>`<path transform="rotate(${22.5*j} 32 32)" d="M32 32Q20 14 32 3Q44 14 32 32"/>`).join('')}
 <circle cx="32" cy="32" r="16"/><circle cx="32" cy="32" r="11"/>
 <circle cx="32" cy="59" r="22" fill="none" stroke-width="9"/><circle cx="32" cy="59" r="22" fill="none" stroke="url(#${gold})" stroke-width="7"/><rect x="24" y="26" width="16" height="17" rx="6"/></g></svg>`;
}

// A guest's touch plays the ornament in place in the scene.
function ritualArt(id){
 const repeat=(n,draw)=>Array.from({length:n},(_,i)=>draw(i)).join('');
 const designs={
 haldi:()=>repeat(22,i=>`<g transform="rotate(${i*137.5} 100 100)"><path style="--d:${i*28}ms" d="M99 98q-7 -7 0 -12q8 5 0 12" fill="url(#petal)"/></g>`),
 mehendi:()=>repeat(12,i=>`<g transform="rotate(${i*30} 100 100)"><path pathLength="1" d="M100 100Q78 76 100 47Q122 76 100 100M100 64Q88 78 100 84Q109 75 100 64M100 46Q85 34 100 22Q115 34 100 46M100 35V16M86 56Q79 52 81 43Q89 46 86 56Z" fill="none" stroke="#ffdf98" stroke-width="1.4"/><circle cx="100" cy="12" r="2" fill="#ffdf98"/></g>`),
 bangles:()=>repeat(3,i=>`<g style="--d:${i*130}ms;--x:${(i-1)*40}px" fill="none"><circle cx="100" cy="100" r="49" stroke="#713708" stroke-width="9"/><circle cx="100" cy="100" r="49" stroke="#ffd587" stroke-width="7"/><circle cx="100" cy="100" r="49" stroke="${['#9e2130','#ae7822','#085237'][i]}" stroke-width="4" stroke-dasharray="5 3"/></g>`),
 sangeet:()=>repeat(14,i=>`<g transform="translate(${9+i*14} 0)"><g style="--d:${i*85}ms"><circle cx="0" cy="${90+30*Math.sin(i)}" r="19" fill="url(#halo)"/><circle cy="${90+30*Math.sin(i)}" r="2" fill="#fff7db"/></g></g>`),
 wedding:()=>`<circle cx="100" cy="85" r="88" fill="url(#halo)"/><path d="M100 103Q72 93 100 43C96 65 135 88 100 103" fill="url(#petal)"/><path d="M100 102Q89 95 100 72Q114 95 100 102" fill="#fffbd3"/><path d="M44 106H156Q100 170 44 106M92 136Q100 144 76 151H124Q100 144 108 136" fill="url(#petal)" stroke="#ffedbc"/>`
 };
 return `<svg class="offering" viewBox="0 0 200 200" aria-hidden="true"><defs><linearGradient id="petal" x2=".4" y2="1"><stop stop-color="#fffaca"/><stop offset=".42" stop-color="#ffcb43"/><stop offset="1" stop-color="#ac4811"/></linearGradient><radialGradient id="halo"><stop stop-color="#ffefad"/><stop offset=".26" stop-color="#ffa62c" stop-opacity=".74"/><stop offset="1" stop-color="#ed7000" stop-opacity="0"/></radialGradient></defs>${designs[id]()}</svg>`;
}
