'use strict';
const fs=require('node:fs');
const assert=require('node:assert/strict');
const manifest=require('./publish.json');
const info=require('./invitation-dist/version.json');
const folder='invitation-dist/releases/'+info.release+'/';
const html=fs.readFileSync('invitation-dist/index.html','utf8');
assert(!/(src\/main|vendor\/react|@vite)/.test(html),'Incorrect entry point');
assert(html.includes(info.release));
assert(!html.includes('local.css'));
const local=fs.readFileSync('local.css','utf8');
for(const mask of ['wash','foreedge','margin']){
  const png=fs.readFileSync('assets/'+mask+'.png').toString('base64');
  assert(local.includes('--'+mask+':url(data:image/png;base64,'+png+')'), 'Refresh local.css using node MAKE_PAPER.cjs');
}
for(const f of manifest){
  assert(fs.statSync(folder+f).size>0,f);
  if(!f.startsWith('assets/'))assert(html.includes(info.release+'/'+f),f);
  if(f.endsWith('.css')){
    const css=fs.readFileSync(folder+f,'utf8');
    for(const m of css.matchAll(/url\((assets\/[^)]+)\)/g))assert(manifest.includes(m[1]),m[1]);
  }
}
const cfg=fs.readFileSync(folder+'config.js','utf8');
for(const m of cfg.matchAll(/(?:photo|audio):"(assets\/[^"]+)"/g))assert(manifest.includes(m[1]),m[1]);
console.log('Verified entry page, CSS links and '+manifest.length+' published files.');
