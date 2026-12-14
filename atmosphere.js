'use strict';
// Scene coordinates are relative to the actual photograph. All moving elements
// use opacity and transforms. The browser schedules motion without a JS draw loop.
function createAtmosphere(){
 const landscape=matchMedia('(orientation: landscape)');
 let current=null;
 const lamps=[
   [[.109,.53,.27],[.16,.61,.11],[.37,.639,.14],[.61,.631,.14],[.021,.881,.26],[.95,.744,.09]],
   [[.376,.085,.18],[.819,.156,.27],[.753,.148,.11],[.503,.24,.085],[.303,.218,.09],[.466,.672,.11],[.79,.306,.08]]
 ];
 const gems=[
   [[.313,.614],[.355,.66],[.31,.744],[.377,.605],[.447,.621],[.51,.622],[.605,.616],[.765,.605],[.82,.65],[.828,.737]],
   [[.225,.733],[.291,.703],[.317,.73],[.356,.743],[.407,.714],[.441,.842],[.281,.866],[.178,.797]]
 ];
 function stop(){
   current=null;
 }
 function start(page){
   current=page;
   warm(page);
 }
 function warm(page){
   if(simple())return;
   const {layer,image,id}=page;
   const wide=landscape.matches, economical=body.classList.contains('economy');
   if(layer.dataset.lit===String(wide)+economical)return;
   layer.querySelectorAll('.illumination,.air').forEach(n=>n.remove());
   layer.dataset.lit=String(wide)+economical;
   let seed=710+page.i;
   const random=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
   function item(parent,cls,styles=''){
     const el=document.createElement('i');
     el.className=cls;el.style.cssText=styles;
     parent.append(el);return el;
   }
   const local=document.createElement('i'),air=document.createElement('i');
   local.className='illumination';air.className='air';
   const spot=(cls,x,y,r,delay=0,speed=3)=>item(local,cls,
    `left:${x*100}%;top:${y*100}%;width:${r*100}%;--delay:${delay}s;--speed:${speed}s`);
   function dust(count,cls){
     if(economical)count=Math.ceil(count*.34);
     for(let i=0;i<count;i++){
       const size=(cls==='bokeh'?9:2)*(1+random()*2.3);
       item(air,cls,`left:${random()*100}%;top:${random()*105}%;width:${size}px;--speed:${(4+7*random()).toFixed(2)}s;--delay:-${(random()*7).toFixed(2)}s;--wind:${Math.round((random()-.5)*66)}px`);
     }
   }
   function petals(count,palette){
     if(economical)count=Math.ceil(count*.34);
     for(let i=0;i<count;i++){
       const z=random(),tile=palette[i%palette.length]*48+Math.floor(random()*48);
       const scale=(.15+.38*z)*(wide?1.22:1);
       const speed=(11-4.2*z+random()*2);
       const petal=item(air,'fall petal',`left:${(i+random())*100/count}%;--speed:${speed}s;--delay:-${speed*random()}s;--wind:${(random()-.5)*160}px;--size:${scale};--spin:${(i%2?1:-1)*(170+180*random())}deg;--alpha:${.54+.34*z}`);
       petal.style.backgroundPosition=`${-56*(tile%16)}px ${-56*Math.floor(tile/16)}px`;
     }
   }
   if(id==='haldi'){
     petals(wide?39:28,[2,3,2,2,3]);
     spot('warmth',wide?.26:.6,wide?.75:.61,.58,-1,6);
     spot('jewel',wide?.338:.62,wide?.79:.534,.07,1.4,4.6);
   }else if(id==='invitation'){
     petals(wide?16:11,[0,0,1,0]);
     spot('sunlight',.11,.17,.5,-2,9);
     for(let j=0;j<4;j++)spot('reflection',.5,.67+j*.038,.18+j*.035,-.7*j,3.8);
   }else if(id==='mehendi'){
     // Sunshine through leaves follows the direction of the silk and the fingers.
     const x=wide?.72:.43,y=wide?.5:.22;
     for(let i=0;i<6;i++)spot('shade',x+random()*.42-.2,y+random()*.27-.13,.16+random()*.16,-i*.7,5+i*.4);
     spot('jewel',wide?.796:.81,wide?.41:.147,.055,1,6);
     dust(9,'pollen');
   }else if(id==='bangles'){
     gems[+wide].forEach(([x,y],i)=>spot('jewel',x,y,wide?.04:.066,.28+i*.33,5.7));
     spot('silk',wide?.27:.51,wide?.77:.68,.23,.15,6.4);
     if(wide)spot('candle',.28,.35,.1,-.1,1.9);
   }else if(id==='sangeet'){
     lamps[+wide].forEach(([x,y,r],i)=>spot('candle',x,y,r,-.4*i,2.6+i*.2));
     const festoon=wide?[.475,.86,.38,.38,.055]:[.144,.984,.535,.51,.065];
     const [a,b,h,k,sag]=festoon;
     for(let i=0;i<13;i+=economical?3:1){
       const u=i/12;
       spot('lamp',a+(b-a)*u,h*(1-u)+k*u+4*sag*u*(1-u),wide?.03:.055,i*.12,4);
     }
     dust(wide?11:7,'bokeh');dust(wide?17:10,'spark');
   }else if(id==='wedding'){
     const x=.503,y=wide?.539:.474;
     spot('candle hearth',x,y,wide?.117:.22,-.4,1.32);
     spot('flame',x,y,wide?.015:.027,-.25,.93);
     for(const dx of [-1,1])spot('candle',.5+dx*(wide?.276:.217),wide?.46:.42,.075,-dx,1.8);
     petals(wide?18:13,[0,0,0,2]);
   }else if(id==='venue'){
     spot('sunlight',wide?.56:.56,.155,.63,-2,9);
     dust(12,'pollen');
     petals(wide?12:9,[0,0,1]);
   }else if(id==='letter'||id==='date'){
     spot('sunlight',wide?.6:.72,.25,.37,-1,7);
   }
   if(local.childElementCount)image.append(local);
   if(air.childElementCount)layer.append(air);
 }
 landscape.addEventListener('change',()=>{if(current)start(current)});
 return {start,stop,warm};
}
