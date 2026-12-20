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
const start=fs.readFileSync(folder+'first-paint.css','utf8');
assert.equal((start.match(/data:image\/webp;base64,/g)||[]).length,4,'Expected both orientations of the two opening images');
for(const title of ['overture','overture-wide','walk','walk-wide']){
 const name='assets/'+title+'.webp';
 assert(manifest.includes(name)&&html.includes('href="'+folder.slice('invitation-dist/'.length)+name+'"'),name+' must be preloaded');
}
assert(manifest.includes('assets/dusk.webp'));
for(const name of ['overture','overture-wide','walk','walk-wide','haldi','mehendi','bangles','sangeet','wedding','dusk']){
 const file=fs.readFileSync(folder+'assets/'+name+'.webp');
 assert.equal(file.toString('ascii',8,12),'WEBP');
}
const cfg=fs.readFileSync(folder+'config.js','utf8');
for(const m of cfg.matchAll(/(?:photo|audio):"(assets\/[^"]+)"/g))assert(manifest.includes(m[1]),m[1]);
console.log('Verified entry page, CSS links and '+manifest.length+' published files.');
const data=require('node:vm').runInNewContext(cfg+'\ninvitation');
const scene=fs.readFileSync(folder+'invitation.js','utf8');
const journey=fs.readFileSync(folder+'journey.js','utf8');
assert.deepEqual(Array.from(data.events,e=>e.id),['haldi','mehendi','bangles','sangeet','wedding']);
for(const e of data.events){
  assert(manifest.includes('assets/'+e.id+'.webp'));
  assert.equal(e.paragraphs.length,3,e.id);
  assert(e.paragraphs.every(p=>typeof p==='string'&&p.trim().length>0));
  assert(data.timing[e.id]>0);
}
assert.equal(data.events.at(-1).muhurtham.length,4);
assert(scene.includes('textBlock(e.paragraphs)')&&scene.includes('textBlock(e.muhurtham)'));
assert(!/id="menu"|<dialog|letterbook|full invitation|showModal|balani|reception/i.test(html+scene+journey+cfg));
assert(html.includes('id="clock"')&&html.includes('id="parchment"'));
assert(html.includes('Your presence is our greatest gift.')&&html.includes('Some celebrations end.'));
assert(fs.statSync(folder+data.audio).size>1000000);
assert(data.maps.startsWith('https://'));
console.log('Verified inline ceremony texts, closing messages, calendar controls, music and map.');
