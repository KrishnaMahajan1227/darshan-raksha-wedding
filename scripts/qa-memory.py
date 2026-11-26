from pathlib import Path
import base64,mimetypes,json
from playwright.sync_api import sync_playwright
root=Path('/mnt/data/SANGAM_ATELIER_FINAL')
asset_root=root/'public'
react_js=(asset_root/'vendor/react.min.js').read_text();dom_js=(asset_root/'vendor/react-dom.min.js').read_text();js=(root/'reports/inmemory-bundle.js').read_text();css=(root/'src/styles.css').read_text();css='\n'.join(x for x in css.splitlines() if not x.startswith('@import'))
entries=[]
for p in (asset_root/'media/new-scenes').glob('*.webp'):
 content=base64.b64encode(p.read_bytes()).decode('ascii');entries.append((f'/media/new-scenes/{p.name}',f'data:image/webp;base64,{content}'))
for p in (asset_root/'media/couple').glob('*.jpg'):
 entries.append((f'/media/couple/{p.name}','data:image/jpeg;base64,'+base64.b64encode(p.read_bytes()).decode('ascii')))
results=[]
with sync_playwright() as pw:
 browser=pw.chromium.launch(headless=True,executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-dev-shm-usage'])
 for w,h in [(390,844)]:
  page=browser.new_page(viewport={'width':w,'height':h},device_scale_factor=1)
  errs=[];page.on('pageerror',lambda err:errs.append(str(err)))
  page.set_content('<!doctype html><html><head><meta name="viewport" content="width=device-width,initial-scale=1"/></head><body><div id="root"></div></body></html>')
  page.add_style_tag(content=css)
  data={key:value for key,value in entries if (('-desktop.webp' in key and w>700) or ('-mobile.webp' in key and w<=700) or ('couple/' in key))}
  page.evaluate('([assetMap])=>{window.__assetMap=assetMap}',[data])
  page.add_script_tag(content=react_js)
  page.add_script_tag(content=dom_js)
  try:page.add_script_tag(content=js)
  except Exception as e:print('INJECTION ERROR',e)
  page.wait_for_timeout(500)
  for i,name in enumerate(['Welcome','The Invitation','The Couple','Our Film','Haldi','Mehendi','Bangle Ceremony','Sangeet','The Wedding','The Venue','With Love']):
   if i:
    try:
     page.get_by_role('button',name='Go to '+name).click(force=True,timeout=1500)
    except Exception as e:print('CLICK ISSUE',w,i,str(e)[:110])
   page.wait_for_timeout(170)
   if w==390:page.screenshot(path=str(root/'screenshots'/f'{i:02d}-{w}.png'),animations='disabled')
   state=page.evaluate('''() => ({sw:document.documentElement.scrollWidth, iw:innerWidth, broken:[...document.querySelectorAll('img')].filter(x=>!x.complete||x.naturalWidth===0).map(x=>x.alt), text:document.body.innerText.slice(0,180), stageScroll:document.querySelector('.stage-inner')?.scrollHeight, stageClient:document.querySelector('.stage-inner')?.clientHeight})''')
   results.append({'width':w,'height':h,'scene':name,'overflow':state['sw']>state['iw']+2,'broken':state['broken'],'stageScroll':state['stageScroll'],'stageClient':state['stageClient'],'errors':list(errs),'visible':state['text']})
  page.close()
 browser.close()
(root/'reports/browser-qa.json').write_text(json.dumps(results,indent=2))
print('TESTED',len(results),'H-OVERFLOW',sum(r['overflow'] for r in results),'BROKEN',sum(bool(r['broken']) for r in results),'ERRORS',sum(bool(r['errors']) for r in results))
for r in results:
 if r['overflow'] or r['broken'] or r['errors']:print('BAD',r['width'],r['scene'],r['errors'][:2],r['broken'])
