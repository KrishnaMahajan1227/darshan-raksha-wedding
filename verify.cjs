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
assert.deepEqual(Array.from(data.events,e=>e.id),['haldi','mehendi','bangles','sangeet','wedding','reception']);
for(const e of data.events){
  if(e.id!=='reception')assert(manifest.includes('assets/'+e.id+'.webp'));
  assert(data.timing[e.id]>0);
}
const ids=['invitation','letter','date','couple','haldi','mehendi','bangles','sangeet','wedding','venue','reception','closing'];
const chapters=[...html.matchAll(/<section id="([a-z]+)"[^>]*>[\s\S]*?<\/section>/g)];
assert.deepEqual(chapters.map(m=>m[1]),ids);
for(const [section,id] of chapters){
  if(id!=='closing')assert(data.timing[id]>0,'Missing reading time for '+id);
  if(!section.includes('data-event='))continue;
  const event=data.events.find(e=>e.id===id);
  assert(section.includes('data-event="'+event.id+'"'));
  assert(section.includes('data-save="'+event.id+'"'));
  assert(section.includes('<time datetime=')&&section.includes('class="day"')&&section.includes('class="hour"'));
  assert(section.includes('class="prelude ruling"'));
  if(id==='reception'){
    assert(section.includes('data-art="venue"') && section.includes(event.address));
    assert(section.includes(event.venue) && section.includes('6:00 PM onwards'));
    assert.equal(event.maps,'https://maps.app.goo.gl/wx5HK21AbNDCwCNu8');
    assert.equal(event.date+'T'+event.start,'2027-02-26T18:00');
    assert(!section.includes(data.venue));
  }else{
    assert(section.includes('class="lead"'));
    assert.equal((section.match(/<p[ >]/g)||[]).length,2,id);
  }
  assert(!/<[^>]+\s(?:hidden|inert)(?:[\s=>])/.test(section));
}
assert(scene.includes('time.dateTime=')&&scene.includes('clockLabel(e.start)'));
assert(!/turnWords|composeStops|passageFrame/.test(journey));
assert(!/overflow-y:\s*(?:auto|scroll)/.test(fs.readFileSync(folder+'edition.css','utf8')));
for(const line of ['Nisha &amp; Deelip Suryawanshi','Dr. Meenakshi &amp; Dr. Parthasarathy'])assert(html.includes(line));
assert.equal(chapters.filter(([s])=>s.includes('data-event="wedding"')).length,1);
assert(!html.includes('Time to be announced'));
assert.equal((html.match(/ onwards<\/span>/g)||[]).length,6);
assert.equal((html.match(/Muhurtham ·/g)||[]).length,1);
assert(data.events.every(e=>/^(?:[01][0-9]|2[0-3]):[0-5][0-9]$/.test(e.start)));
assert(data.events.every(e=>e.onwards));
assert(html.includes('Muhurtham · 10:00 AM onwards'));
assert.equal(data.events.find(e=>e.id==='wedding').start,'10:00');
assert(!/Save both dates|All five celebrations/.test(html));
assert(!/id="menu"|<dialog|letterbook|full invitation|showModal/i.test(html+scene+journey+cfg));
assert(html.includes('id="clock"')&&html.includes('id="parchment"'));
assert(html.includes('Your presence is our greatest gift.')&&html.includes('Come as guests, leave as family.'));
assert(!/rsvp|will you be joining us|let our families know/i.test(html+scene+journey+cfg));
assert.deepEqual(Object.keys(data.timing),['opening',...ids.slice(0,-1)]);
const closing=chapters.at(-1)[0];
assert(closing.includes('class="credit" href="https://alottt.com"') && closing.includes('Designed by <b>Alottt</b>'));
assert(closing.includes('href="#invitation" class="return"'));
assert(fs.statSync(folder+data.audio).size>1000000);
assert(data.maps.startsWith('https://'));
console.log('Verified inline ceremony texts, closing messages, calendar controls, music and map.');
