// Optional source for rebuilding the small motion atlas. Run buildPetals() in a browser.
function buildPetals(){
 const make=(w,h)=>{
   const el=document.createElement('canvas');
   el.width=w;el.height=h;return el;
 };
 const tau=Math.PI*2,{sin,cos,pow}=Math;
 // Project a cupped, scalloped flower petal. Cache a turn of the curved
 // surface as lit strips so painting a shower only costs a few sprite draws.
 const cache=new Map();
 function petal(color,frame){
   const key=color+frame;
   if(cache.has(key))return cache.get(key);
   const tile=make(56,56),ctx=tile.getContext('2d');
   const angle=frame*tau/48, pitch=.62*sin(angle*2+.4),yaw=angle;
   const base={saffron:[255,160,14],lemon:[255,212,86],ivory:[255,249,223],rose:[176,35,59]}[color];
   function vertex(u,v){
     const w=(.12+.88*pow(Math.max(0,sin(Math.PI*pow(v,.7))),.54));
     // Marigold florets have a ruffled lip and narrow tubular base.
     // Mogra is tapered. The rose is cupped with a shallow central notch.
     const rose=color==='rose',mogra=color==='ivory';
     const width=rose?.76*w:mogra?.38*pow(Math.max(.002,sin(v*Math.PI)),.75):
          (.093+.37*pow(1-v,.57))*(.99+.07*sin(v*8));
     const hem=rose?.12*cos(u*4):mogra?0:.085*cos(u*10+.32);
     const x=u*width+.12*sin(v*Math.PI),y=1.57*(v-.5)+hem*pow(1-v,3);
     const z=(rose?.52:.35)*x*x+.40*y*y-.14*y+(rose?.046:mogra?.028:.088)*sin((rose?4:7)*u+v*2);
     const a=x*cos(yaw)+z*sin(yaw),b=z*cos(yaw)-x*sin(yaw);
     return [28+25*a,28+25*(y*cos(pitch)-b*sin(pitch)),b*cos(pitch)+y*sin(pitch)];
   }
   const panels=[];
   for(let j=0;j<8;j++)for(let i=0;i<10;i++){
     const u=i*.2-1,v=j/8,A=vertex(u,v),B=vertex(u+.2,v),C=vertex(u+.2,v+.125),D=vertex(u,v+.125);
     const dx=(B[0]-A[0])/25,dy=(B[1]-A[1])/25,dz=B[2]-A[2];
     const ex=(D[0]-A[0])/25,ey=(D[1]-A[1])/25,ez=D[2]-A[2];
     const nx=dy*ez-dz*ey,ny=dz*ex-dx*ez,nz=dx*ey-dy*ex;
     const diffuse=Math.abs((-.42*nx-.58*ny+.7*nz)/(Math.hypot(nx,ny,nz)||1));
     const energy=.70+.36*diffuse+.1*(1-v)+.028*cos(i*4)-.17*v;
     const rgb=base.map((channel,k)=>Math.min(255,Math.round(channel*energy+(1-v)*[19,17,12][k])));
     panels.push({corners:[A,B,C,D],z:A[2]+B[2]+C[2]+D[2],color:'rgb('+rgb.join(',')+')'});
   }
   panels.sort((a,b)=>a.z-b.z);
   ctx.lineWidth=1.05;ctx.lineJoin='round';
   for(const panel of panels){
     ctx.fillStyle=ctx.strokeStyle=panel.color;
     ctx.beginPath();
     panel.corners.forEach(([x,y])=>ctx.lineTo(x,y));
     ctx.closePath();ctx.fill();ctx.stroke();
   }
   cache.set(key,tile);
   return tile;
 }
 // Build the small lookup table in idle slices, outside the opening movement.
 const palette=['ivory','rose','saffron','lemon'];

 const sheet=make(896,672), brush=sheet.getContext('2d');
 for(let i=0;i<192;i++)brush.drawImage(petal(palette[Math.floor(i/48)],i%48),i%16*56,Math.floor(i/16)*56);
 return sheet.toDataURL('image/webp',.93);
}