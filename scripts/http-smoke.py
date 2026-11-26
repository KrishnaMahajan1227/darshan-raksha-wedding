from pathlib import Path
import subprocess,urllib.request,time
root=Path(__file__).resolve().parents[1]
p=subprocess.Popen(['node','scripts/serve.mjs'],cwd=root,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
try:
 time.sleep(2.5)
 for path in ['/','/src/App.js','/src/styles.css','/media/new-scenes/arrival-desktop.webp','/media/new-scenes/haldi-mobile.webp','/media/new-scenes/wedding-desktop.webp','/media/couple/bride.jpg','/og-image.jpg']:
  with urllib.request.urlopen('http://127.0.0.1:4173'+path,timeout=8) as r:
   print(r.status,len(r.read()),path)
finally:
 p.terminate();p.wait(timeout=5)
