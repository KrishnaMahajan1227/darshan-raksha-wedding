'use strict';
// A portrait mount with a chased edge and ruby lotus settings.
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

