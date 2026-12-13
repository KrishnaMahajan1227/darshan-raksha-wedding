// Independent pieces of foil artwork. All coordinates share a 200 × 64 plate.
function engraving(id) {
  const repeat = (n, draw) => Array.from({length:n},(_,i)=>draw(i)).join('');
  const mirror = plate => plate+'<g transform="translate(200 0) scale(-1 1)">'+plate+'</g>';
  const ray = i => `<path transform="rotate(${i*10-80} 100 43)" d="M100 19v-${i%2?6:12}"/>`;
  const petal = i => `<path transform="rotate(${i*30} 100 32)" d="M100 26Q90 18 100 8Q110 18 100 26M100 20v-6"/>`;
  const ring = (x,side) => `<g class="${side}">
    <circle cx="${x}" cy="32" r="22" stroke-width="1.8"/>
    <circle cx="${x}" cy="32" r="19" stroke-dasharray="1 3" stroke-width="2"/>
    <circle cx="${x}" cy="32" r="16.5" />
  </g>`;
  const plates={
    haldi:()=>`<g class="rays">${repeat(17,ray)}<path d="M81 43a19 19 0 0 1 38 0M84 42a16 16 0 0 1 32 0" /></g>
      <path d="M64 45H136Q116 61 100 55Q84 61 64 45ZM89 59H111M73 48H127" />
      ${mirror('<path d="M10 44H59M24 40H54M54 44l-6-5-6 5 6 5z"/>')}`,
    mehendi:()=>`<g class="henna">${mirror(`
      <path pathLength="1" d="M77 37C62 77 22 40 44 23C60 11 72 36 58 39C48 41 48 29 55 32C56 33 56 34 55 35 M72 44Q73 18 50 9Q65 9 73 20M38 28Q38 14 24 16Q30 25 38 28M35 32Q19 27 10 37Q26 42 35 32M36 37Q20 39 25 52Q36 48 36 37"/>
      <path d="M72 50Q56 64 39 53M37 22Q46 9 59 17" stroke-width="2.4" stroke-dasharray=".1 4"/>`)}
      ${repeat(12,petal)}<circle cx="100" cy="32" r="5"/>
    </g>`,
    bangles:()=>`${mirror('<path d="M8 32H43L49 27L55 32L49 37L43 32H61M22 36H36"/>')}
     ${ring(88,'ruby')}${ring(112,'jade')}<path d="M100 26l4 6-4 6-4-6z" fill="currentColor"/>`,
    sangeet:()=>mirror(`<path d="M6 32H28M14 36H25"/>
      ${repeat(12,i=>`<path class="string" style="--beat:${i*55}ms" d="M${34+i*5.7} 32v-${[4,7,13,6,3,10,16,21,14,6,12,5][i]}m0 0V${32+[4,7,13,6,3,10,16,21,14,6,12,5][i]}" stroke-width="1.8"/>`)}
      <path d="M100 6V58M96 8l4-5 4 5" />`),
    wedding:()=>`${mirror('<path d="M11 41Q30 31 46 41T76 41M27 42Q42 54 55 44M50 40Q44 24 28 28Q36 38 50 40M56 41Q52 31 61 26Q63 36 56 41"/>')}
      <path d="M76 39Q100 42 124 39Q100 65 76 39ZM92 55h16M88 59h24"/>
      <path class="flame" d="M100 36C88 31 101 16 99 5C117 27 105 34 100 36ZM100 35Q96 30 102 22Q105 29 100 35" fill="currentColor" fill-rule="evenodd" />`
  };
  return `<svg class="engraved" viewBox="0 0 200 64" fill="none" aria-hidden="true" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.25">${plates[id]()}</svg>`;
}

// Locations measured on the original scene and its portrait crop, in percent.
// Each point moves with the photograph, even when the viewport changes.
const lights = {
  haldi:[[27,74,50,75],[22,71,42,70],[32,75,57,76],[25,72,47,72],[29,70,53,69],[19,73,38,73]],
  bangles:[[24,70,28,70],[34,70,48,70],[32,78,41,78],[40,74,61,75]],
  sangeet:[[82.5,15,69,15],[75,15.4,55,15.4],[50.4,23.6,11,23.6],[65.3,32.6,38,32.6],[79.6,31,62,31],[52.2,38,14,38],[61.6,35,31,35]],
  wedding:[[50.3,52,50.6,52],[11,21,20,48],[89,21,80,48]]
};
function lighting(id){
  return (lights[id]||[]).map(([x,y,u,v],i)=>
    `<i style="--x:${x}%;--y:${y}%;--u:${u}%;--v:${v}%;--i:${i}"></i>`).join('');
}
