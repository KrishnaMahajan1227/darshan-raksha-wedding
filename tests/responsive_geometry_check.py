from pathlib import Path
from playwright.sync_api import sync_playwright
import re,json
root=Path(__file__).resolve().parents[1]
css=re.sub(r'@import url\([^;]+;', '',(root/'src/styles.css').read_text())
js=(root/'reports/inmemory-bundle.js').read_text()
react=(root/'public/vendor/react.min.js').read_text();dom=(root/'public/vendor/react-dom.min.js').read_text()
views=[(320,568),(360,640),(360,800),(375,812),(390,844),(430,932),(768,1024),(1024,768),(1366,768),(1440,900),(1920,1080)]
results=[]
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox','--disable-dev-shm-usage','--disable-background-networking'])
 for width,height in views:
  pg=b.new_page(viewport={'width':width,'height':height})
  errors=[];pg.on('pageerror',lambda e:errors.append(str(e)))
  pg.goto('about:blank');pg.set_content('<div id="root"></div>');pg.add_style_tag(content=css)
  pg.add_script_tag(content=react);pg.add_script_tag(content=dom);pg.add_script_tag(content=js)
  pg.wait_for_selector('.sangam-app',timeout=12000)
  pg.add_style_tag(content='''.stage-incoming,.stage-outgoing,.bg-current{animation:none!important;}.stage-outgoing{display:none!important;}.bg-music-holder{display:none!important}''')
  for scene in range(10):
   pg.evaluate('i=>document.querySelectorAll(".chapter-items button")[i].click()',scene)
   stats=pg.evaluate('''() => {
     const q=s=>document.querySelector(s);const r=e=>{if(!e)return null;let b=e.getBoundingClientRect();return {top:b.top,bottom:b.bottom,left:b.left,right:b.right,width:b.width,height:b.height}};
     const stage=r(q('.cinema-stage'));const inner=q('.stage-incoming')||q('.stage-settled'); const film=r(inner?.querySelector('.film-screen'));
     return {w:document.documentElement.scrollWidth,h:document.documentElement.scrollHeight,stage,film,innerOverflow:inner?.scrollHeight-inner?.clientHeight,act:r(inner?.querySelector('.act'))};
   }''')
   ok=stats['w']<=width+1 and stats['h']<=height+1 and not errors
   if stats['film']:
    f=stats['film']; st=stats['stage'];
    if f['top']<st['top']-1 or f['bottom']>st['bottom']+1:ok=False
    if f['width']< min(240,width*.68):ok=False
   results.append({'width':width,'height':height,'scene':scene,'pass':ok,'overflow':stats['innerOverflow'],'film':stats['film'],'errors':errors[:]})
  pg.close()
 b.close()
failed=[r for r in results if not r['pass']]
(root/'reports/scroll-motion-qa/geometry.json').write_text(json.dumps({'total':len(results),'passed':len(results)-len(failed),'failed':failed,'results':results},indent=2))
print('geometry',len(results),'passed',len(results)-len(failed),'failed',len(failed))
for r in failed[:10]:print('FAIL',r)
if failed:raise SystemExit(1)
