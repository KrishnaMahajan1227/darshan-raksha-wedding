'use strict';
// Each floral ceremony has its own motion and petal shapes. A sprite is a
// projection of a curved petal from one of 48 angles (see BUILD_PETALS.js).
function createFlowers(){
 const plane=$('#flowers'),brush=plane.getContext('2d',{alpha:true});
 if(!brush)return {set(){},breeze(){},stop(){},load(){}};
 const sheet=new Image();
 const {sin,cos,min,max,round}=Math;
 let w,h,pixel,last=0,queue=0,clock=0,view='cover',air=[],gusts=[];
 let seed=36752,loaded=false,enabled=false;
 const rand=()=>(seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296;
 // Rose, mogra, marigold and yellow blossoms belong to different chapters.
 // Reflections, chandeliers and oil lamps get an entirely clear canvas.
 const palette={
   cover:[1,0,0,1],invitation:[0,1,0],haldi:[2,3,2,3,2],
   mehendi:[0],wedding:[1,1,0,1]
 };
 const countScale={cover:.49,invitation:.61,haldi:2.24,mehendi:.83,wedding:1.58};
 const scale={cover:.78,invitation:.84,haldi:1.13,mehendi:.94,wedding:1.09};
 const budget=()=>body.classList.contains('economy');
 function size(){
   const ratio=min(devicePixelRatio||1,budget()?1:1.45,1200/Math.max(innerWidth,innerHeight));
   w=innerWidth;h=innerHeight;pixel=ratio;
   const width=round(w*pixel),height=round(h*pixel);
   if(plane.width!==width||plane.height!==height){plane.width=width;plane.height=height}
 }
 const limit=x=>max(0,min(1,x));
 const band=(x,a,b,s)=>limit((x-a)/s)*limit((b-x)/s);
 // Clear the portrait and the printed portion of each leaf, even for a
 // petal passing very close to the viewer. Keep the edges in motion.
 function clarity(x,y){
   const edge=band(x,.028,.972,.115);
   if(view==='haldi'||view==='wedding'){
     // Keep the centre of the couple's portrait open and the type legible.
     if(w>h)return 1-Math.max(.98*band(x,.036,.52,.12)*band(y,.105,.607,.12),band(x,.45,1.04,.112)*band(y,.04,.97,.16));
     return 1-Math.max(.98*band(x,.072,.928,.19)*band(y,.075,.37,.072),
       band(x,.011,.989,.19)*band(y,.496,1.04,.117));
   }
   if(w>h){
     if(view==='cover'||view==='invitation')return 1-.96*band(y,.16,.79,.16)*
       max(band(x,.01,.46,.085),band(x,.51,.97,.09));
     if(['letter','date','couple'].includes(view))return 1-band(x,.17,.83,.16);
     const right=view==='mehendi'||view==='sangeet';
     const t=right?1-x:x;
     return 1-max(.97*band(t,.015,.54,.11)*band(y,.04,.68,.13),
                  band(t,.46,.99,.07)*band(y,.02,.99,.15));
   }
   if(view==='invitation')return 1-max(.8*band(y,.11,.43,.09)*edge,band(y,.70,1.07,.1)*edge);
   if(['letter','date','couple'].includes(view))return 1-edge*band(y,.08,.95,.13);
   if(view==='mehendi')return 1-max(.997*band(x,.04,.96,.12)*band(y,.065,.43,.1),edge*band(y,.47,1.05,.108));
   const upper=view==='cover'?.38:.325;
   return 1-max(.99*edge*band(y,.06,upper,.077),
     edge*band(y,view==='cover'?.51:.49,1.05,.115));
 }
 function pick(){
   const colors=palette[view]||palette.cover;
   return colors[Math.floor(rand()*colors.length)];
 }
 function flake(i,total,initial){
   const z=rand(),mogra=view==="mehendi",rose=view==="wedding";
   return {z,home:mogra?(i%2?.86:.02)+rand()*.12:(i+rand())/total,phase:6.28*rand(),roll:(rose?1.04:1.64)+rand()*(mogra?1.1:1.9),
     y:initial?rand()*1.1-.06:-.04-rand()*.06,tint:pick(),rate:(mogra?.74:rose?.81:1)*(.072+.112*z),
     dir:rand()<.5?-1:1,twist:rand()*6.28,opacity:0};
 }
 function plot(p,x,y,alpha,extent,t,extra=0){
   if(x<-.08||x>1.08||y<-.1||y>1.08||alpha<.015)return;
   const theta=p.phase+p.dir*t*p.roll;
   const frame=p.tint*48+Math.floor((theta*5.2+100000*48)%48);
   const a=p.twist+theta*.42+.61*sin(t*2.15+p.phase)+extra;
   const scale=pixel*extent/56;
   const u=cos(a)*scale,v=sin(a)*scale;
   brush.setTransform(u,v,-v,u,x*w*pixel,y*h*pixel);
   brush.globalAlpha=limit(alpha);
   brush.drawImage(sheet,(frame%16)*56,Math.floor(frame/16)*56,56,56,-28,-28,56,56);
 }
 function draw(now){
   queue=0;
   if(!enabled||!palette[view]||simple()||document.hidden||!loaded)return;
   if(body.classList.contains('paused')||body.classList.contains('binding')){
     last=0;return;
   }
   const dt=last?min(.066,(now-last)/1000):.016;
   if(dt<.013||(budget()&&dt<.027&&last)){queue=requestAnimationFrame(draw);return}
   last=now;clock+=dt;
   brush.setTransform(1,0,0,1,0,0);
   brush.clearRect(0,0,plane.width,plane.height);
   const count=round((budget()?14:22)*min(1.7,max(1,w/775))*(countScale[view]||1));
   const base=min(1.32,max(.84,Math.sqrt(w*h/365000)));
   while(air.length<count)air.push(flake(air.length,count,true));
   for(let i=air.length-1;i>=0;i--){
     let p=air[i];
     const angle=clock*(1.37+.62*p.z)+p.phase;
     p.y+=dt*p.rate*(1+.21*sin(angle*1.7));
     if(p.y>1.07)p=air[i]=flake(i,max(count,air.length),false);
     const x=p.home+(sin(angle)*.066+.05*sin(clock*.83+p.phase*2))*(w>h?.6:view==="mehendi"?.54:1);
     // Change colour between scenes while the petal turns edge-on.
     if(p.next!==undefined&&clock>p.change){
       const theta=p.phase+p.dir*clock*p.roll;
       if(Math.abs(cos(theta*(5.2*Math.PI/24)))<.24||p.opacity<.15||clock>p.change+1.04){
         p.tint=p.next; p.next=undefined;
       }
     }
     const target=i>=count?0:clarity(x,p.y);
     p.opacity+=min(1,dt*12)*(target-p.opacity);
     if(i>=count&&p.opacity<.01){air.splice(i,1);continue}
     plot(p,x,p.y,p.opacity*(.64+.34*p.z)*band(p.y,0,1,.038),
       base*scale[view]*(15+22*p.z*p.z),clock);
   }
   for(let i=gusts.length-1;i>=0;i--){
     const p=gusts[i],t=(clock-p.start)/p.life;
     if(t>1){gusts.splice(i,1);continue}
     if(t<0)continue;
     if(p.cascade){
       const wide=w>h;
       const u=p.home+p.arc*Math.sin(t*3.38)+.034*sin(p.phase+9*t);
       const x=wide?u*.57:u;
       const y=-.06+t*(.68+.35*t)+.046*sin(p.phase+9*t);
       plot(p,x,y,band(t,0,1,.14)*(.018+.98*clarity(x,y)),base*(22+p.z*33),t*3.3,p.arc*t*8);
       continue;
     }
     const x=p.home+p.d*(t-.5)*.44+.06*sin(t*4+p.phase);
     const y=p.d>0?1.12-t*1.3+.10*sin(p.phase+t*5):-.06+1.21*t+.15*sin(p.phase+t*3);
     plot(p,x,y,band(t,0,1,.22)*(.025+.94*clarity(x,y)),base*(18+p.z*32),t*2.7,p.d*t*2);
   }
   queue=requestAnimationFrame(draw);
 }
 function run(){if(enabled&&loaded&&!queue&&!document.hidden&&!body.classList.contains("paused"))queue=requestAnimationFrame(draw)}
 function stop(){enabled=false;cancelAnimationFrame(queue);queue=last=0;air=[];gusts=[];brush.setTransform(1,0,0,1,0,0);brush.clearRect(0,0,plane.width,plane.height)}
 function set(id){
   if(simple()||!palette[id]){
     view=id;stop();return;
   }
   if(!enabled){size();enabled=true}
   if(id===view&&id!=='cover'&&queue)return;
   view=id;
   if(id==='cover'){air=[];gusts=[];clock=last=0;seed=36752}
   // Never carry marigolds into the following ceremony.
   if(id!=='invitation'){air=[];gusts=[];brush.setTransform(1,0,0,1,0,0);brush.clearRect(0,0,plane.width,plane.height)}
   if(id==='haldi'||id==='wedding'){
     const wedding=id==='wedding',n=budget()?14:wedding?26:36;
     for(let j=0;j<n;j++){
       const p=flake(j,n,true),side=j%2;
       const edge=rand()*.25;
       const home=wedding?(side?1-edge:edge):(j+rand())/n;
       const arc=wedding?(side?-1:1)*(.031+rand()*.19):(-.17+rand()*.26);
       gusts.push({...p,home,arc,cascade:true,start:clock+(wedding?.65:.395)+rand()*(wedding?1.26:.94),
         life:(wedding?3.15:2.24)+rand()*1.81});
     }
   }
   for(const p of air){p.next=pick(); p.change=clock+.04+.39*rand()}
   run();
 }
 function breeze(d){
   if(simple()||!palette[view])return;
   const n=budget()?5:9;
   for(let i=0;i<n;i++)gusts.push({...flake(i,n,true),d,start:clock+rand()*.48,life:1.33+rand()*.99});
 }
 sheet.onload=()=>{loaded=true;run()};
 function load(){
   if(simple()||sheet.src)return;
   sheet.fetchPriority='low';
   sheet.onerror=()=>{sheet.onerror=null;sheet.src=asset('assets/petals.webp')};
   sheet.src=asset('assets/fast/petals.webp');
 }
 let resizing=0;
 window.addEventListener('resize',()=>{
   if(enabled&&!resizing)resizing=requestAnimationFrame(()=>{resizing=0;if(enabled)size()});
 },{passive:true});
 document.addEventListener('visibilitychange',()=>{last=0;run()});
 new MutationObserver(run).observe(body,{attributeFilter:['class']});
 return {set,breeze,stop,load};
}

// Strong musical attacks in the supplied recording, in hundredths of a second.
// Only the three pools of light breathe with the audio. The clear space between
// them and the faces stays unlit. No audio analyser or network request is needed.
const accents=[112,147,291,332,372,475,517,570,629,673,743,815,857,898,940,997,1044,1082,1166,1238,1308,1352,1423,1479,1537,1581,1650,1707,1768,1847,1903,1987,2032,2072,2157,2215,2258,2300,2356,2442,2529,2584,2627,2673,2756,2814,2900,2981,3062,3122,3163,3232,3290,3349,3392,3433,3475,3530,3575,3619,3661,3716,3801,3847,3914,3959,4027,4069,4111,4167,4252,4298,4339,4423,4491,4567,4622,4708,4754,4794,4848,4904,4978,5020,5075,5160,5204,5275,5331,5387,5431,5471,5530,5615,5659,5698,5754,5841,5884,5925,5980,6065,6121,6178,6239,6293,6379,6435,6493,6549,6662,6720,6802,6886,6945,7001,7114,7229,7286,7344,7400,7456,7541,7596,7711,7752,7793,7850,7938,8023,8136,8248,8306,8349,8390,8448,8505,8616,8674,8730,8843,8928,9014,9071,9128,9185,9241,9285,9382,9440,9525,9582,9639,9697,9809,9864,9979,10020,10062,10147,10190,10290,10433,10489,10574,10716,10801,10914,11026,11071,11140,11224,11311,11396,11452,11510,11553,11622,11678,11794,11849,11933,12019,12130,12232,12303,12388,12472,12544,12615,12698,12756,12870,12926,13038,13095,13152,13210,13266,13322,13381,13436,13492,13551,13607,13663,13747,13833,13948,14004,14060,14117,14202,14286,14358,14511,14595,14682,14740,14851,14939,15023,15080,15136,15194,15249,15305,15420,15476,15589,15646,15732,15846,15929,16098,16241,16325,16382,16438,16496,16552,16608,16664,16721,16778,16892,16949,16991,17062,17117,17233,17288,17372,17459,17574,17686,17742,17855,17911,17969,18026,18137,18221,18278,18365,18451,18536,18591,18676,18733,18789,18845,18902,18960,19043,19127,19214,19355,19497,19666,19808,19952,19992,20033,20089,20263,20405,20489,20545,20601,20658,20714,20771,20856,21084,21167,21311,21425,21479,21594,21649,21706,21765,21806,21847,21903,22219,22301,22359,22415,22529,22586,22656,22839,22924,22968,23066,23110,23238,23294,23378,23435,23492,23562,23603,23660,23717,23829,23889,23974,24031,24115,24172,24256,24342,24398,24469,24511,24554,24597,24653,24710,24781,24850,24895,24936,25051,25106,25150,25248,25333,25391,25446,25558,25703,25785,25844,25901,26013,26070,26156,26241,26297,26354,26438,26522,26581,26637,26748,26806,26890,26976,27087,27202,27260,27317,27372,27431,27486,27540,27657,27697,27738,27797,27854,27909,27966,28022,28108,28277,28392,28447,28563,28604,28644,28731,28789,28874,28929,29016,29100,29184,29241,29357,29467,29551,29609,29696,29779,29836,29922,30036,30090,30150,30232,30289,30376,30416,30457,30543,30586,30701,30856,30912,30997,31054,31196,31280,31394];
function lanternValue(t){
 let l=0,r=accents.length;
 const now=t*100+5;
 while(l<r){
   const mid=(l+r)>>>1;
   if(accents[mid]<=now)l=mid+1;else r=mid;
 }
 if(!l)return 0;
 const age=now-accents[l-1];
 return age<10?Math.sin(age*Math.PI/20)**2:Math.exp(-(age-10)/21);
}
function musicLights(){
 let stage=null,lamps=[],frame=0,prev=-100;
 function halt(){
   if(frame)cancelAnimationFrame(frame);
   frame=0;
 }
 function tick(now){
   frame=0;
   if(!stage||simple()||document.hidden||body.classList.contains('paused'))return;
   if(now-prev>=30){
     const t=musicPosition();
     for(const [j,light] of lamps.entries()){
       const strength=t===null?.42+.32*Math.sin(.0027*now-j*1.2):lanternValue(t-j*.063);
       light.style.opacity=(.13+.78*strength).toFixed(3);
     }
     prev=now;
   }
   frame=requestAnimationFrame(tick);
 }
 function sync(){
   halt();
   if(stage&&!simple()&&!document.hidden&&!body.classList.contains('paused'))frame=requestAnimationFrame(tick);
 }
 document.addEventListener('visibilitychange',sync);
 new MutationObserver(sync).observe(body,{attributeFilter:['class']});
 return function follow(page){
   stage=page?.id==='sangeet'?page.layer:null;
   lamps=stage?Array.from(stage.querySelectorAll('.accent')):[];
   prev=-100;sync();
 };
}

function createAtmosphere(){
 const lights=musicLights();
 const landscape=matchMedia('(orientation: landscape)');
 let current=null;
 const flowers=createFlowers();
 function stop(){
   lights(null);current=null;flowers.stop();
 }
 function start(page){
   current=page;
   flowers.set(page?.id||'cover');
   if(page)warm(page);
   lights(page);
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
   // These positions are in the painted plate, independent of the crop.
   // Register the specular highlights to metal and glass in the artwork.
   const gleam=(points,pace,loop,offset=0)=>points.forEach(([x,y,r=.058],j)=>
     spot('jewel',x,y,r,offset+j*pace,loop));
   if(id==='haldi'){
     spot('sunlight',.485,.105,.53,-1,5);
     spot('dawn',.54,.045,.8,-.83,6.8);
     gleam([[.191,.098],[.272,.079],[.384,.084],[.52,.094],[.7,.04]],.19,5.7,.63);
     dust(17,'pollen');
   }else if(id==='invitation'){
     spot('sunlight',wide?.78:.85,wide?.19:.15,.43,-2,7);
     dust(13,'pollen');
   }else if(id==='mehendi'){
     // The henna moves from the bracelet towards the square ring.
     spot('shade',.32,.086,.4,-1.38,6.8);
     spot('dawn',.81,.021,.69,-1.5,7.8);
     spot('sunlight',.767,.039,.325,-1.5,6.1);
     gleam([[.202,.502,.04],[.161,.493,.051],[.124,.471,.052],[.098,.449,.044]],.22,5.93,1.83);
     gleam([[.616,.571,.056],[.651,.556,.046],[.632,.53,.058],[.648,.507,.05],[.644,.449,.043],[.633,.414,.038],[.639,.353,.064]],.29,4.54,.53);
     const vine=document.createElementNS('http://www.w3.org/2000/svg','svg');
     vine.setAttribute('viewBox','0 0 1122 1402');vine.setAttribute('class','hennaVine');
     vine.innerHTML=`<g>
       <path pathLength="1" d="M726 697 Q711 672 722 654 C743 625 753 646 740 657 Q733 663 735 653 M712 675 Q707 649 697 648 Q718 645 716 628"/>
       <path pathLength="1" d="M729 643 Q706 620 729 598 C740 586 749 605 736 615 M704 638 Q689 596 723 592 Q749 583 739 555"/>
       <path pathLength="1" d="M724 593 Q688 586 713 560 Q734 539 721 522 M733 583 Q749 557 730 549 Q714 545 716 528"/>
       <path pathLength="1" d="M722 549 Q695 544 716 519 L717 505 M736 548 Q748 522 754 510"/>
     </g>`;
     local.append(vine);
     spot('ringLight',.639,.352,.068,2.48,4.54);
   }else if(id==='bangles'){
     // Project the highlights along the axis of the bride's raised wrist.
     const metal=[[301,1131],[307,1122],[317,1106],[324,1097],[331,1087],[338,1077],[346,1068],[353,1054],[361,1045],[368,1033],[375,1023],[382,1010]];
     metal.forEach(([x,y],i)=>spot('jewel flash',x/1122,y/1402,i%5===0?.084:.047,.42+.092*i,3.23));
     spot('churi',.307,.764,.214,.43,3.23);
     spot('caustic',.307,.764,.173,.37,3.23);
     gleam([[.269,.817,.087],[.354,.716,.08],[.401,.676],[.448,.618],[.46,.583,.081],[.752,.32],[.204,.494]],.28,5.05,1.45);
     spot('warmth',.525,.13,.395,-.92,5.71);
     spot('shade',.65,.114,.5,-1,7.7);
     spot('dawn',.61,.02,.55,-1.73,7.93);
     dust(8,'pollen');
   }else if(id==='sangeet'){
     // Centre every point on a painted bulb. The glow flows from one
     // chandelier to the other and returns along the same festoon.
     const cable=[[206,6],[286,39],[386,67],[498,86],[582,90],[670,84],[755,74],[842,52],[931,32],
       [883,139],[783,162],[513,175],[427,172],[340,161],[255,138]];
     for(let j=0;j<cable.length;j+=economical?2:1){
       const [x,y]=cable[j];
       spot('lamp bulb',x/1122,y/1402,.044,.104*j-.16,3.99);
     }
     [[.089,.087,.29],[.94,.087,.29],[.523,.064,.107]].forEach(([x,y,r])=>spot('accent',x,y,r));
     gleam([[.09,.162,.071],[.398,.387,.057],[.669,.376,.047],[.819,.355,.069],[.935,.176,.08]],.625,4.16,.06);
     for(const x of [.089,.937]){
       const side=x>.5?' reflected':'';
       spot('ray'+side,x,.124,.365,x>.5?-2.5:-.55,5.5);
       if(!economical)spot('ray plum'+side,x,.13,.225,x>.5?-.34:-2.55,6.37);
     }
     for(let j=0;j<(economical?6:13);j++){
       const x=j%2?.84+random()*.15:.015+random()*.122;
       spot('halo',x,.36+.504*random(),.03+random()*.068,-j*.816,3.55+random()*2.14);
     }
   }else if(id==='wedding'){
     spot('candle',.476,.869,.42,-.2,1.72);spot('flame',.482,.864,.023,-.1,1.3);
     spot('sunlight',.50,.065,.48,-.7,7);
     gleam([[.34,.203],[.429,.21],[.51,.22],[.59,.214],[.682,.201],[.737,.194]],.16,5.84,1.1);
     for(let j=0;j<(economical?9:24);j++){
       const x=j%2?.12+random()*.29:.58+random()*.33;
       const ember=spot('ember',x,.814+random()*.10,.008+.021*random(),-random()*4,2.7+random()*2.5);
       ember.style.setProperty('--scatter',((x-.5)*27).toFixed(1)+'vmin');
     }
   }else if(id==='reception'){
     // Keep the dusk light on the chandeliers and jewellery in this portrait.
     [[.22,.30,.088],[.917,.37,.065],[.793,.32,.05],[.920,.101,.12]].forEach(
       ([x,y,r],j)=>spot('candle',x,y,r,-j*.41,2.2+j*.23));
     spot('sunlight',.916,.09,.33,-1.5,5.5);
     gleam([[.339,.483,.046],[.406,.573,.039],[.45,.478,.047],[.766,.529,.036]],.38,6.52,1.13);
   }else if(id==='venue'){
     // Only the lanterns, setting sun, and jewellery catch the last light.
     [[.432,.451,.061],[.461,.433,.047],[.971,.403,.079],[.991,.587,.082]].forEach(
       ([x,y,r],j)=>spot('candle',x,y,r,-j*.41,2.2+j*.23));
     spot('sunlight',.294,.148,.33,-1.5,5.5);
     gleam([[.577,.578,.046],[.607,.543,.039],[.624,.51,.047],[.72,.413,.036]],.38,6.52,1.13);
   }else if(id==='letter'||id==='date'){
     spot('candle',.5,.874,.125,-.3,2.2);
     if(wide)for(const x of [.263,.731])spot('candle',x,.625,.071,-x,2.7);
   }
   if(local.childElementCount)(image.querySelector('.plate')||image).append(local);
   if(air.childElementCount)layer.append(air);
 }
 landscape.addEventListener('change',()=>{if(current)start(current)});
 return {start,stop,warm,breeze:flowers.breeze,load:flowers.load};
}
