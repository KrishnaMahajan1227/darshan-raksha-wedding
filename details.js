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

// Custom double ogee with a chased rim and hand-drawn lotus finial.
function arch(){
  const frame="M200 19 C219 51 259 43 275 74 Q374 72 376 168 V453 Q356 455 354 477 H46 Q44 455 24 453 V168 Q26 72 125 74 C141 43 181 51 200 19Z";
  const petal='M0 0 Q-14 -9 0 -27 Q14 -9 0 0Z';
  const fan=Array.from({length:7},(_,n)=>`<path d="${petal}" transform="rotate(${(n-3)*24})"/>`).join('');
  return `<svg viewBox="0 0 400 510" aria-hidden="true">
   <defs>
    <linearGradient id="metal" x1="0" y1=".14" x2=".95" y2="1">
      <stop stop-color="#896031"/><stop offset=".14" stop-color="#fff2bb"/><stop offset=".4" stop-color="#c99852"/><stop offset=".55" stop-color="#ffefbf"/><stop offset=".82" stop-color="#b0772e"/><stop offset="1" stop-color="#fae3a6"/>
    </linearGradient>
    <clipPath id="aperture" clipPathUnits="objectBoundingBox"><path d="${frame}" transform="scale(.0025 .001960784)"/></clipPath>
   </defs>
   <g fill="none" stroke="url(#metal)">
    <path d="${frame}" stroke="#28190b" stroke-width="18"/>
    <path d="${frame}" stroke-width="16"/>
    <path d="${frame}" stroke-width="11" stroke="#67401d"/>
    <path d="${frame}" stroke-width="9"/>
    <path d="${frame}" stroke-width="6" stroke="#855421"/>
    <path d="${frame}" stroke-width="3.4" stroke-dasharray=".1 5.2" stroke-linecap="round" stroke="#ffe3a3"/>
    <path d="M40 486H360M47 492H353M28 466Q32 475 25 483Q11 476 20 470M372 466Q368 475 375 483Q389 476 380 470" stroke-width="2"/>
    <path d="M12 170Q15 59 121 62Q162 33 168 37M388 170Q385 59 279 62Q238 33 232 37" stroke-width="1.5"/>
    <g fill="#48200f" stroke="#dbaf68" stroke-width="1.3" transform="translate(200 31)">${fan}</g>
    <g fill="#48200f" stroke="#dbaf68" transform="translate(200 481) scale(.78 -.78)">${fan}</g>
   </g>
  </svg>`;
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
