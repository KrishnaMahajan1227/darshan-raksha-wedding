import base64,subprocess,json,sys,os
from pathlib import Path
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]
report=root/'reports';out=report/'targeted-shots';out.mkdir(parents=True,exist_ok=True)
subprocess.run(['node','scripts/compile-offline.cjs'],cwd=root,check=True)
subprocess.run(['node','scripts/inmemory-qa.cjs'],cwd=root,env={**os.environ,'NODE_PATH':'/opt/nvm/versions/node/v22.16.0/lib/node_modules'},check=True)

assets={}
for path in sorted((root/'public/media/new-scenes').glob('*.webp')):
 assets[f'/media/new-scenes/{path.name}']='data:image/webp;base64,'+base64.b64encode(path.read_bytes()).decode('ascii')
for path in sorted((root/'public/media/couple').glob('*.jpg')):
 assets[f'/media/couple/{path.name}']='data:image/jpeg;base64,'+base64.b64encode(path.read_bytes()).decode('ascii')
for path in sorted((root/'public/media/audio').glob('*.wav')):
 assets[f'/media/audio/{path.name}']='data:audio/wav;base64,'+base64.b64encode(path.read_bytes()).decode('ascii')

css=(root/'src/styles.css').read_text()
import re
css=re.sub(r'@import url\([^;]+;', '',css)
bundle=(report/'inmemory-bundle.js').read_text()
react=(root/'public/vendor/react.min.js').read_text()
dom=(root/'public/vendor/react-dom.min.js').read_text()
checks=[]

with sync_playwright() as p:
 browser=p.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox','--disable-dev-shm-usage','--disable-background-networking'])
 for width,height in [(360,800),(390,844),(768,1024),(1440,900),(1920,1080)]:
  pg=browser.new_page(viewport={'width':width,'height':height},device_scale_factor=1,accept_downloads=True)
  errors=[];pg.on('pageerror',lambda e:errors.append(str(e)))
  pg.goto('about:blank')
  pg.set_content('<div id="root"></div>')
  pg.add_style_tag(content=css)
  pg.add_script_tag(content=react)
  pg.add_script_tag(content=dom)
  pg.add_script_tag(content='window.__assetMap = '+json.dumps(assets)+';')
  pg.add_script_tag(content=bundle)
  pg.wait_for_selector('.sangam-app',timeout=18000)
  for i in range(10):
   pg.evaluate('i=>document.querySelectorAll(".chapter-items button")[i].click()',i)
   pg.wait_for_timeout(50)
   data=pg.evaluate('''() => {
     const scroll=document.documentElement.scrollWidth;
     const imgs=Array.from(document.querySelectorAll('.background-host img,.portrait-arch img'));
     const ev=document.querySelector('.details-inline');
     return {width:scroll,viewport:innerWidth,loaded:imgs.every(i=>i.complete&&i.naturalWidth>0),place:ev?.innerText||'',scene:document.querySelector('.sangam-app')?.className||'',panelHeight:document.querySelector('.stage-inner')?.clientHeight||0, contentHeight:document.querySelector('.act')?.scrollHeight||0};
   }''')
   good=data['width']<=width+1 and data['loaded'] and not errors
   if i in [4,5,6,7] and 'PLACE' in data['place']:good=False
   if i==8 and 'PLACE' not in data['place']:good=False
   checks.append({'viewport':f'{width}x{height}','sceneIndex':i,'pass':good,'details':data,'errors':errors[:]})
   if width in [390,1440] and i in [6,7,8,9]:
    pg.wait_for_timeout(350)
    pg.screenshot(path=str(out/f'{width}_{i}.png'))
  # music popup test
  pg.locator('.sound-link').click()
  frame=pg.locator('.music-popup iframe');frame.wait_for(timeout=3000)
  src=frame.get_attribute('src');rect=frame.bounding_box()
  checks.append({'test':f'music-player-{width}','pass':('start=20' in src and rect['width']>=200 and rect['height']>=200),'src':src,'rect':rect})
  pg.locator('.music-popup-heading button').click()
  checks.append({'test':f'music-close-{width}','pass':pg.locator('.music-popup').count()==0})
  if width==390:
   # no network required - trigger click and check data-only ICS
   pg.evaluate('document.querySelectorAll(".chapter-items button")[4].click()')
   with pg.expect_download(timeout=8000) as download:
    pg.get_by_role('button',name='Add to calendar').click()
   path=out/'sample-haldi.ics';download.value.save_as(path)
   content=path.read_text()
   checks.append({'test':'calendar-one','pass':'DTSTART;VALUE=DATE:20270221' in content and 'DTEND;VALUE=DATE:20270222' in content})
   pg.evaluate('document.querySelectorAll(".chapter-items button")[9].click()')
   with pg.expect_download(timeout=8000) as download:
    pg.get_by_role('button',name='Add to calendar').click()
   path=out/'all-events.ics';download.value.save_as(path)
   content=path.read_text()
   checks.append({'test':'calendar-all','pass':content.count('BEGIN:VEVENT')==5 and '20270222' in content})
  pg.close()
 browser.close()

(report/'targeted-qa.json').write_text(json.dumps({'total':len(checks),'passed':sum(c['pass'] for c in checks),'checks':checks},indent=2))
failed=[c for c in checks if not c['pass']]
print('checks',len(checks),'failed',len(failed))
for c in failed[:12]:print('FAIL',c)
if failed:sys.exit(1)
