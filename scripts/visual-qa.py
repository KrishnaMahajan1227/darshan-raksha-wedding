import os,time,subprocess,json
from pathlib import Path
from playwright.sync_api import sync_playwright
root=Path('/mnt/data/SANGAM_ATELIER_FINAL')
server=subprocess.Popen(['python','-m','http.server','4173','--directory',str(root/'dist')],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
time.sleep(1.4)
results=[]
try:
 with sync_playwright() as p:
  browser=p.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox','--disable-dev-shm-usage'])
  for width,height in [(1440,900),(390,844),(360,800),(768,1024)]:
   page=browser.new_page(viewport={'width':width,'height':height},device_scale_factor=1)
   errors=[]
   page.on('pageerror',lambda e:errors.append(str(e)))
   page.goto('http://127.0.0.1:4173/',wait_until='domcontentloaded',timeout=15000)
   page.wait_for_timeout(700)
   for scene in range(11):
    page.goto(f'http://127.0.0.1:4173/?scene={scene}',wait_until='domcontentloaded',timeout=15000)
    page.wait_for_timeout(850)
    out=root/'screenshots'/f'{scene:02d}-{width}.png'
    if width in (1440,390):page.screenshot(path=str(out),animations='disabled')
    state=page.evaluate('''() => ({bodyW:document.documentElement.scrollWidth,winW:innerWidth,imgs:[...document.querySelectorAll('img')].map(i=>({ok:i.complete&&i.naturalWidth>0,src:i.getAttribute('src')})),visible:document.body.innerText.slice(0,130)})''')
    results.append({'scene':scene,'width':width,'height':height,'overflow':state['bodyW']>state['winW']+2,'brokenImages':[i['src'] for i in state['imgs'] if not i['ok']],'errors':errors.copy(),'visible':state['visible']})
   page.close()
  browser.close()
finally:server.terminate();server.wait(timeout=5)
(root/'reports'/'browser-qa.json').write_text(json.dumps(results,indent=2))
print('total',len(results),'overflow',sum(x['overflow'] for x in results),'broken-images',sum(len(x['brokenImages']) for x in results),'js-error-snapshots',sum(bool(x['errors']) for x in results))
for x in results:
 if x['overflow'] or x['brokenImages'] or x['errors']:print(x)
