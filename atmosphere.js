'use strict';
// Scene coordinates are relative to the painted scene. All moving elements
// use opacity and transforms. The browser schedules motion without a JS draw loop.
function createAtmosphere(){
 const landscape=matchMedia('(orientation: landscape)');
 let current=null;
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
   // These positions are in the painted plate, independent of the crop.
   if(id==='haldi'){
     petals(wide?21:16,[2,3,2,2,3]);
     spot('sunlight',.58,.08,.42,-1,5);
   }else if(id==='invitation'){
     petals(wide?8:6,[0,1,0,1]);
     spot('sunlight',wide?.83:.76,wide?.16:.23,.31,-2,7);
   }else if(id==='mehendi'){
     spot('shade',.5,.37,.33,-2,6); spot('shade',.18,.6,.38,-3,7);
     petals(5,[0,0,1]);
   }else if(id==='bangles'){
     [[.365,.636],[.504,.671],[.626,.73],[.817,.353]].forEach(([x,y],i)=>spot('jewel',x,y,.058,.64+i*.45,5));
     spot('warmth',.85,.13,.31,-.7,4);
   }else if(id==='sangeet'){
     const candles=[[.12,.12],[.215,.118],[.31,.108],[.47,.068],[.57,.048],[.69,.071],[.801,.098],[.929,.07],[.833,.228],[.09,.26]];
     for(let i=0;i<candles.length;i+=economical?2:1)spot('lamp',...candles[i],.092,-i*.24,3.45);
     dust(7,'spark');
   }else if(id==='wedding'){
     spot('candle',.51,.78,.35,-.2,1.72);spot('flame',.484,.787,.025,-.1,1.3);
     spot('sunlight',.54,.17,.36,-.7,7);
     petals(wide?12:9,[0,0,0,2]);
   }else if(id==='venue'){
     spot('sunlight',.56,.155,.63,-2,9);petals(7,[0,0,1]);
   }else if(id==='letter'||id==='date'||id==='couple'){
     spot('candle',.5,.874,.125,-.3,2.2);
     if(wide)for(const x of [.263,.731])spot('candle',x,.625,.071,-x,2.7);
   }
   if(local.childElementCount)(layer.classList.contains('painting')?image.querySelector('.plate'):image).append(local);
   if(air.childElementCount)layer.append(air);
 }
 const paper=document.querySelector('.drift');
 for(let i=0;i<6;i++){
  const q=document.createElement('i');
  q.className='fall petal';
  const tile=[12,73,4,63,28,8][i];
  q.style.cssText='left:'+[7,14,81,86,91,97][i]+'%;--speed:'+(8+0.42*i)+'s;--delay:-'+(1.32*i)+'s;--wind:'+((i%2?1:-1)*28)+'px;--size:'+(0.19+i*.037)+';--spin:'+(190+i*27)+'deg;--alpha:.72';
  q.style.backgroundPosition=(-56*(tile%16))+'px '+(-56*Math.floor(tile/16))+'px';
  paper.append(q);
 }
 landscape.addEventListener('change',()=>{if(current)start(current)});
 return {start,stop,warm};
}
