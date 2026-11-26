from playwright.sync_api import sync_playwright
from pathlib import Path
root=Path('/mnt/data/SANGAM_ATELIER_FINAL/dist')
from urllib.parse import urlparse
import mimetypes
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox'])
 page=b.new_page(viewport={'width':1440,'height':900})
 def handle(route):
  parsed=urlparse(route.request.url)
  pathname=parsed.path
  path=root/(pathname.lstrip('/') or 'index.html')
  if not path.exists() or not path.is_file():
   route.fulfill(status=404,body='not found')
  else:
   mime=mimetypes.guess_type(str(path))[0] or 'application/octet-stream'
   route.fulfill(status=200,body=path.read_bytes(),content_type=mime)
 page.route('**/*',handle)
 try:
  page.goto('http://wedding.test/?scene=0',wait_until='domcontentloaded',timeout=10000)
  page.wait_for_timeout(400)
  print('title',page.title(),'text',page.locator('body').inner_text()[:100])
  page.screenshot(path='/mnt/data/route-test.png')
 except Exception as e:print(repr(e))
 b.close()
