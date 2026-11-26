from pathlib import Path
from playwright.sync_api import sync_playwright
import base64, json, re, subprocess, os, sys
root=Path(__file__).resolve().parents[1]
report=root/'reports'/'scroll-motion-qa'
report.mkdir(parents=True,exist_ok=True)
subprocess.run(['node','scripts/compile-offline.cjs'],cwd=root,check=True,env={**os.environ,'NODE_PATH':'/opt/nvm/versions/node/v22.16.0/lib/node_modules'})
subprocess.run(['node','scripts/inmemory-qa.cjs'],cwd=root,check=True,env={**os.environ,'NODE_PATH':'/opt/nvm/versions/node/v22.16.0/lib/node_modules'})
assets={}
for folder in ['new-scenes','couple']:
 for file in (root/'public/media'/folder).iterdir():
  if file.suffix.lower() not in {'.webp','.jpg','.jpeg','.png'}:continue
  typ={'webp':'image/webp','jpg':'image/jpeg','jpeg':'image/jpeg','png':'image/png'}[file.suffix[1:]]
  assets[f'/media/{folder}/{file.name}']=f'data:{typ};base64,'+base64.b64encode(file.read_bytes()).decode()
css=re.sub(r'@import url\([^;]+;', '',(root/'src/styles.css').read_text())
for path,data in assets.items(): css=css.replace('url(\''+path+'\')', 'url("'+data+'")')
bundle=(root/'reports/inmemory-bundle.js').read_text()
react=(root/'public/vendor/react.min.js').read_text()
dom=(root/'public/vendor/react-dom.min.js').read_text()
checks=[]
views=[(320,568),(360,800),(375,812),(390,844),(430,932),(768,1024),(1024,768),(1366,768),(1440,900),(1920,1080)]
with sync_playwright() as p:
 browser=p.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox','--disable-dev-shm-usage','--disable-background-networking'])
 for width,height in views:
  page=browser.new_page(viewport={'width':width,'height':height},device_scale_factor=1,accept_downloads=True)
  errors=[]
  page.on('pageerror',lambda error: errors.append(str(error)))
  page.goto('about:blank'); page.set_content('<div id="root"></div>')
  page.add_style_tag(content=css)
  page.add_script_tag(content=react);page.add_script_tag(content=dom)
  page.add_script_tag(content='window.__assetMap='+json.dumps(assets)+';')
  page.add_script_tag(content=bundle)
  page.wait_for_selector('.sangam-app',timeout=20000)
  # speed up checking geometry only; keep a separate test with real animation
  page.add_style_tag(content='''.stage-incoming,.stage-outgoing,.bg-current{animation-duration:1ms!important;} .stage-outgoing{visibility:hidden!important;} .bg-music-holder{display:none!important;}''')
  for idx in range(10):
   page.evaluate('idx => document.querySelectorAll(".chapter-items button")[idx].click()',idx)
   page.wait_for_timeout(20)
   stats=page.evaluate('''() => {
    const q=s=>document.querySelector(s);let stage=q('.cinema-stage'), inner=q('.stage-incoming')||q('.stage-settled'), act=inner?.querySelector('.act');
    const r=e=>{if(!e)return null;let x=e.getBoundingClientRect();return {x:x.x,y:x.y,w:x.width,h:x.height,bottom:x.bottom,right:x.right,cx:x.x+x.width/2,cy:x.y+x.height/2}};
    const loaded=[...document.querySelectorAll('.bg-current img,.portrait-arch img')].every(i=>i.complete&&i.naturalWidth>0);
    const film=q('.film-screen'), nav=q('.chapter-nav');
    const overflow=inner&&inner.scrollHeight-inner.clientHeight;
    return {width:document.documentElement.scrollWidth,vp:innerWidth,loaded,stage:r(stage),inner:r(inner),act:r(act),film:r(film),nav:r(nav),overflow,pic:q('.film-poster')?getComputedStyle(q('.film-poster')).backgroundImage:'',pageHeight:document.documentElement.scrollHeight}
   }''')
   ok = stats['width']<=width+1 and stats['loaded'] and not errors and stats['pageHeight']<=height+1
   # Film player not clipped (unless content is scrollable)
   if idx==3 and stats['film'] and stats['stage']:
    f=stats['film']; stage=stats['stage'];
    if f['y']<stage['y']-1 or f['bottom']>stage['bottom']+1: ok=False
    if f['w']<min(240,width*.70):ok=False
   checks.append({'viewport':f'{width}x{height}','scene':idx,'ok':ok,'stats':{k:v for k,v in stats.items() if k!='pic'},'errors':list(errors)})
   if idx in [0,1,2,3,4,8,9] and (width,height) in [(320,568),(390,844),(430,932),(768,1024),(1440,900)]:
    page.screenshot(path=str(report/f'{width}x{height}_scene{idx}.png'))
  page.close()
 # test actual upward/downward transition on one normal portrait viewport
 page=browser.new_page(viewport={'width':390,'height':844},device_scale_factor=1)
 page.goto('about:blank');page.set_content('<div id="root"></div>')
 page.add_style_tag(content=css)
 page.add_script_tag(content=react);page.add_script_tag(content=dom)
 page.add_script_tag(content='window.__assetMap='+json.dumps(assets)+';');page.add_script_tag(content=bundle)
 page.wait_for_selector('.sangam-app')
 page.locator('.chapter-items button').nth(2).click();page.wait_for_timeout(800)
 page.locator('.chapter-items button').nth(3).click();page.wait_for_timeout(200)
 state=page.evaluate('''() => ({dir:document.querySelector('.sangam-app').className, incoming:getComputedStyle(document.querySelector('.stage-incoming')).animationName, outgoing:!!document.querySelector('.stage-outgoing')})''')
 page.screenshot(path=str(report/'transition_200ms.png'))
 checks.append({'test':'forward-scroll-motion','ok':'motion-forward' in state['dir'] and 'chapterSlideUpIn' in state['incoming'] and state['outgoing'],'state':state})
 page.wait_for_timeout(800)
 page.locator('.chapter-items button').nth(2).click();page.wait_for_timeout(200)
 state=page.evaluate('''() => ({dir:document.querySelector('.sangam-app').className,incoming:getComputedStyle(document.querySelector('.stage-incoming')).animationName,outgoing:!!document.querySelector('.stage-outgoing')})''')
 checks.append({'test':'reverse-scroll-motion','ok':'motion-reverse' in state['dir'] and 'chapterSlideDownIn' in state['incoming'] and state['outgoing'],'state':state})
 browser.close()
(report/'results.json').write_text(json.dumps(checks,indent=2))
failed=[x for x in checks if not x['ok']]
print('QA total=',len(checks),'passed=',len(checks)-len(failed),'failed=',len(failed))
for item in failed[:12]: print('FAIL',item['viewport'] if 'viewport' in item else item['test'],item.get('scene',''),item.get('errors',[]),item.get('stats',{}).get('film',{}))
if failed:sys.exit(1)
