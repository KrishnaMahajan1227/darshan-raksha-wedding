import base64,subprocess,json,os,re,sys
from pathlib import Path
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]
rep=root/'reports'/'alignment-qa';rep.mkdir(parents=True,exist_ok=True)
subprocess.run(['node','scripts/compile-offline.cjs'],cwd=root,check=True)
subprocess.run(['node','scripts/inmemory-qa.cjs'],cwd=root,env={**os.environ,'NODE_PATH':'/opt/nvm/versions/node/v22.16.0/lib/node_modules'},check=True)
assets={}
for folder in ['new-scenes','couple']:
 for path in (root/'public/media'/folder).glob('*'):
  if path.suffix.lower() not in {'.webp','.jpg','.jpeg','.png'}:continue
  mime={'webp':'image/webp','jpg':'image/jpeg','jpeg':'image/jpeg','png':'image/png'}[path.suffix.lower().lstrip('.')]
  assets[f'/media/{folder}/{path.name}']=f'data:{mime};base64,'+base64.b64encode(path.read_bytes()).decode('ascii')
css=re.sub(r'@import url\([^;]+;', '',(root/'src/styles.css').read_text())
bundle=(root/'reports/inmemory-bundle.js').read_text()
react=(root/'public/vendor/react.min.js').read_text()
dom=(root/'public/vendor/react-dom.min.js').read_text()
result=[]
with sync_playwright() as p:
 browser=p.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox','--disable-dev-shm-usage','--disable-background-networking'])
 for width,height in [(360,800),(390,844),(430,932),(768,1024),(1024,768),(1366,768),(1440,900),(1920,1080)]:
  pg=browser.new_page(viewport={'width':width,'height':height},device_scale_factor=1)
  errors=[];pg.on('pageerror',lambda e:errors.append(str(e)))
  pg.goto('about:blank');pg.set_content('<div id="root"></div>')
  pg.add_style_tag(content=css)
  pg.add_script_tag(content=react);pg.add_script_tag(content=dom)
  pg.add_script_tag(content='window.__assetMap='+json.dumps(assets)+';')
  pg.add_script_tag(content=bundle)
  pg.wait_for_selector('.sangam-app',timeout=18000)
  pg.add_style_tag(content='.bg-music-holder {display:none!important;}.bg-previous{display:none!important;}.bg-current{animation:none!important;}.stage-inner{animation:none!important;}')
  for i in range(10):
   pg.evaluate('i=>document.querySelectorAll(".chapter-items button")[i].click()',i)
   pg.wait_for_timeout(45)
   data=pg.evaluate('''() => {
   const rect=e=>{if(!e)return null;const r=e.getBoundingClientRect();return {x:r.x,y:r.y,w:r.width,h:r.height,cx:r.x+r.width/2,cy:r.y+r.height/2,left:r.left,right:r.right,top:r.top,bottom:r.bottom}};
   let stage=document.querySelector('.cinema-stage'),act=document.querySelector('.act'),section=document.querySelector('.ceremony-copy'),detail=document.querySelector('.details-inline'),chapter=document.querySelector('.chapter-nav'),bg=document.querySelector('.bg-layer img');
   const parts=['.act','.ceremony-copy','.ceremony-copy h2','.ceremony-copy .scriptline','.ceremony-copy .bodycopy','.details-inline','.details-inline span','.ceremony-links','.palm-arch','.paper-content','.paper-date','.intro-label','.portrait-gallery','.film-screen','.venue-links','.venue-act address','.arrival-act h1'].map(s=>({sel:s,r:rect(document.querySelector(s))})).filter(x=>x.r);
   const inner=stage?.querySelector('.stage-inner');
   const imgs=Array.from(document.querySelectorAll('.background-host img,.portrait-arch img'));
   return {vp:{width:innerWidth,height:innerHeight},stage:rect(stage),act:rect(act),chapter:rect(chapter),inner:{clientHeight:inner?.clientHeight,scrollHeight:inner?.scrollHeight,clientWidth:inner?.clientWidth,scrollWidth:inner?.scrollWidth},docWidth:document.documentElement.scrollWidth,loaded:imgs.every(x=>x.complete&&x.naturalWidth>0),parts,bg:{naturalWidth:bg?.naturalWidth,naturalHeight:bg?.naturalHeight},font:window.getComputedStyle(document.querySelector('h2')||document.querySelector('h1')).fontFamily};
   }''')
   row={'width':width,'height':height,'scene':i,'errors':errors[:],'data':data};result.append(row)
   if i in [1,2,4,8,9]:
    if width in [390,1440]:pg.screenshot(path=str(rep/f'{width}x{height}_scene{i}.png'))
  pg.close()
 browser.close()
(rep/'metrics.json').write_text(json.dumps(result,indent=2))
for r in result:
 if r['width'] not in (360,390,768,1440):continue
 data=r['data'];pieces={x['sel']:x['r'] for x in data['parts']}
 print(r['width'],r['scene'],'Act',round(pieces['.act']['cy']), 'center',round(pieces['.ceremony-copy']['cx']) if '.ceremony-copy' in pieces else '-', 'scroll',round(data['inner']['scrollHeight']-data['inner']['clientHeight']),'errors',r['errors'][:1]);
