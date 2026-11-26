from pathlib import Path
from playwright.sync_api import sync_playwright
import re,subprocess,os,json
root=Path(__file__).resolve().parents[1]
subprocess.run(['node','scripts/inmemory-qa.cjs'],cwd=root,check=True,env={**os.environ,'NODE_PATH':'/opt/nvm/versions/node/v22.16.0/lib/node_modules'})
css=re.sub(r'@import url\([^;]+;', '',(root/'src/styles.css').read_text())
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox','--disable-dev-shm-usage','--disable-background-networking'])
 page=b.new_page(viewport={'width':390,'height':844})
 page.goto('about:blank');page.set_content('<div id="root"></div>')
 page.add_style_tag(content=css)
 page.add_script_tag(content=(root/'public/vendor/react.min.js').read_text())
 page.add_script_tag(content=(root/'public/vendor/react-dom.min.js').read_text())
 page.add_script_tag(content=(root/'reports/inmemory-bundle.js').read_text())
 page.wait_for_selector('.sangam-app')
 page.locator('.chapter-items button').nth(2).click();page.wait_for_timeout(840)
 page.locator('.chapter-items button').nth(3).click();page.wait_for_timeout(180)
 f=page.evaluate('''() => ({direction:document.querySelector('.sangam-app').className, name:getComputedStyle(document.querySelector('.stage-incoming')).animationName,old:document.querySelectorAll('.stage-outgoing').length})''')
 page.wait_for_timeout(830)
 page.locator('.chapter-items button').nth(2).click();page.wait_for_timeout(180)
 r=page.evaluate('''() => ({direction:document.querySelector('.sangam-app').className, name:getComputedStyle(document.querySelector('.stage-incoming')).animationName,old:document.querySelectorAll('.stage-outgoing').length})''')
 print(json.dumps({'forward':f,'reverse':r},indent=2))
 assert 'motion-forward' in f['direction'] and f['name']=='chapterSlideUpIn' and f['old']
 assert 'motion-reverse' in r['direction'] and r['name']=='chapterSlideDownIn' and r['old']
 b.close()
