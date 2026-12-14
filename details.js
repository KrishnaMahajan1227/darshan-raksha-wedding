'use strict';
// Both trims follow the same outline as the clipped photograph.
function portraitFrame(){
 const rim="M200 18 C236 18 250 44 295 44 H325 C326 73 354 96 382 96 V426 C355 426 336 447 336 473 H258 C234 473 223 490 200 490 C177 490 166 473 142 473 H64 C64 447 45 426 18 426 V96 C46 96 74 73 75 44 H105 C150 44 164 18 200 18Z";
 const bud='<path d="M0 0Q-10-9 0-23Q10-9 0 0ZM0-2V-14M0 0Q-16 1-21-11Q-11-12 0 0M0 0Q16 1 21-11Q11-12 0 0"/>';
 return `<svg viewBox="0 0 400 510" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <defs>
   <linearGradient id="gilt" x1="0" x2=".84" y1="0" y2="1">
    <stop stop-color="#9d672e"/><stop offset=".2" stop-color="#fff5c3"/><stop offset=".32" stop-color="#af713d"/><stop offset=".6" stop-color="#ffedaf"/><stop offset=".86" stop-color="#ae723b"/><stop offset="1" stop-color="#ffeebf"/>
   </linearGradient>
   <clipPath id="aperture" clipPathUnits="objectBoundingBox"><path d="${rim}" transform="scale(.0025 .001960784)"/></clipPath>
   <g id="etch" stroke="#f7d79e" stroke-width="1.1" fill="none">
    <path d="M0 0C33 0 48 20 94 20H130Q132 54 174 70V137"/>
    <path d="M101 10H139Q136 48 183 62V90" stroke-width=".7"/>
    <path d="M136 9q0-3 3-5q3 2 3 5q-3 4-6 0Z" fill="#e5b471"/>
    <g transform="translate(150 29) rotate(45) scale(.76)">${bud}</g>
   </g>
  </defs>
  <g fill="none">
   <path d="${rim}" stroke="#210c08" stroke-width="11"/>
   <path d="${rim}" stroke="url(#gilt)" stroke-width="9"/>
   <path d="${rim}" stroke="#573119" stroke-width="5.5"/>
   <path d="${rim}" stroke="url(#gilt)" stroke-width="2.5"/>
   <use href="#etch" transform="translate(200 6)"/><use href="#etch" transform="translate(200 6) scale(-1 1)"/>
   <use href="#etch" transform="translate(200 502) scale(1 -1)"/><use href="#etch" transform="translate(200 502) scale(-1 -1)"/>
  </g>
 </svg>`;
}
