from PIL import Image,ImageEnhance,ImageOps,ImageFilter,ImageDraw
from pathlib import Path
import math
project=Path(__file__).resolve().parents[1]
root=project/'public/media/new-scenes';root.mkdir(parents=True,exist_ok=True)
base=project
sources={
 'arrival':base/'assets/source-visuals/pavilion-original.png',
 'invitation':base/'assets/source-visuals/pavilion-original.png',
 'couple':base/'public/media/scenes/entrance.webp',
 'film':base/'public/media/scenes/courtyard-detail.webp',
 'haldi':base/'assets/source-visuals/haldi-original.png',
 'mehendi':base/'public/media/scenes/entrance.webp',
 'bangles':base/'assets/source-visuals/temple-4.png',
 'sangeet':base/'assets/source-visuals/temple-5.png',
 'wedding':base/'assets/source-visuals/temple-6.png',
 'venue':base/'public/media/scenes/courtyard-detail.webp',
 'closing':base/'assets/source-visuals/pavilion-original.png',
}
# Grading is chosen to make scenes progress from bright morning into warm evening, without sacrificing natural skin detail.
grades={
 'arrival':((1.0,1.0,1.0),1.08,1.05),
 'invitation':((1.02,.97,.91),.90,1.02),
 'couple':((1.02,.96,.90),.90,1.04),
 'film':((.94,.98,1.03),.85,1.06),
 'haldi':((1.04,1.02,.83),1.09,1.08),
 'mehendi':((.83,1.07,.86),.94,1.08),
 'bangles':((1.06,.83,.89),.82,1.12),
 'sangeet':((.84,.78,1.03),.63,1.12),
 'wedding':((1.08,.94,.83),.96,1.08),
 'venue':((.97,1.04,.91),1.04,1.06),
 'closing':((1.03,.91,.87),.68,1.06),
}

def cover(im,w,h,focal=.5):
 iw,ih=im.size; scale=max(w/iw,h/ih); nw=int(iw*scale+.5);nh=int(ih*scale+.5)
 im=im.resize((nw,nh),Image.Resampling.LANCZOS); x=int(max(0,(nw-w)*focal));y=int((nh-h)*.5)
 return im.crop((x,y,x+w,y+h))

def graded(im,name):
 mult,bright,contrast=grades[name];im=ImageEnhance.Brightness(im).enhance(bright);im=ImageEnhance.Contrast(im).enhance(contrast)
 r,g,b=im.split();r=r.point(lambda p:min(255,int(p*mult[0])));g=g.point(lambda p:min(255,int(p*mult[1])));b=b.point(lambda p:min(255,int(p*mult[2])));
 return Image.merge('RGB',(r,g,b))

def vignette(im,amt=.18):
 w,h=im.size
 v=Image.new('L',(w,h));p=v.load()
 for yy in range(h):
  for xx in range(w):
   dx=(xx-w/2)/(w/2);dy=(yy-h/2)/(h/2);d=min(1,(dx*dx*.6+dy*dy*.35)**.75)
   p[xx,yy]=int(255*(1-amt*d))
 black=Image.new('RGB',(w,h),'#100b0a');return Image.composite(im,black,v)

for name,path in sources.items():
 image=Image.open(path).convert('RGB')
 for mode,(w,h) in [('desktop',(1600,900)),('mobile',(900,1600))]:
  # Horizontal orientation selects separate architectural framing; portrait crops prioritize carvings/florals.
  focal={'haldi':.52,'mehendi':.52,'bangles':.45,'sangeet':.47,'venue':.53}.get(name,.5)
  scene=cover(image,w,h,focal=focal)
  scene=graded(scene,name)
  scene=vignette(scene,.20 if mode=='desktop' else .13)
  scene.save(root/f'{name}-{mode}.webp','WEBP',quality=85,method=6)
 print(name)
