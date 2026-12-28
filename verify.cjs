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
  if(f.endsWith('.js')){
    assert(html.includes('<script data-entry="'+f+'">'),f+' is missing');
    const js=fs.readFileSync(folder+f,'utf8');
    assert(html.includes(js.replace(/<\/script/gi,'<\\/script')),f+' inline bundle is stale');
  }
  if(f.endsWith('.css')){
    const css=fs.readFileSync(folder+f,'utf8');
    for(const m of css.matchAll(/url\((assets\/[^)]+)\)/g))assert(manifest.includes(m[1]),m[1]);
  }
}
const start=fs.readFileSync(folder+'first-paint.css','utf8');
assert.equal((start.match(/data:image\/webp;base64,/g)||[]).length,4,'Expected both orientations of the two opening images');
for(const title of ['overture','overture-wide','walk','walk-wide']){
 const name='assets/'+title+'.webp';
 assert(manifest.includes(name),name);
 assert(manifest.includes('assets/fast/'+title+'.avif'));
 if(title.startsWith('overture'))assert(html.includes('srcset="releases/'+info.release+'/assets/fast/'+title+'.avif"'));
}
assert(manifest.includes('assets/dusk.webp'));
for(const name of ['overture','overture-wide','walk','walk-wide','haldi','mehendi','bangles','sangeet','wedding','reception','dusk']){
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
  assert(manifest.includes('assets/'+e.id+'.webp'));
  assert(data.timing[e.id]>0);
}
const ids=['invitation','letter','date','couple','haldi','mehendi','bangles','sangeet','wedding','venue','reception','closing'];
const chapters=[...html.matchAll(/<section id="([a-z]+)"[^>]*>[\s\S]*?<\/section>/g)];
assert.deepEqual(chapters.map(m=>m[1]),ids);
const letter=chapters.find(m=>m[1]==='letter')[0];
for(const [person,degree] of [['groom','B.Des Product Design'],['bride','MD Radiologist']]){
  assert(letter.includes('<span data-person="'+person+'">'+data[person]+'</span><span class="degree">('+degree+')</span>'));
  assert.equal(html.split(degree).length,2,'Show each degree once, on the family invitation');
}
for(const [section,id] of chapters){
  if(id!=='closing')assert(data.timing[id]>0,'Missing reading time for '+id);
  if(!section.includes('data-event='))continue;
  const event=data.events.find(e=>e.id===id);
  assert(section.includes('data-event="'+event.id+'"'));
  assert(section.includes('data-save="'+event.id+'"'));
  assert(section.includes('<time datetime=')&&section.includes('class="day"')&&section.includes('class="hour"'));
  assert(section.includes('class="prelude ruling"'));
  if(id==='reception'){
    assert(!section.includes('data-art=') && section.includes(event.address));
    assert(manifest.includes('assets/fast/reception.avif'));
    assert(html.includes('"reception": "data:image/webp;base64,'));
    assert(!fs.readFileSync(folder+'assets/reception.webp').equals(fs.readFileSync(folder+'assets/dusk.webp')));
    assert(section.includes(event.venue) && section.includes('6:00 PM onwards'));
    assert.equal(event.maps,'https://maps.app.goo.gl/wx5HK21AbNDCwCNu8');
    assert.equal(event.date+'T'+event.start,'2027-02-26T18:00');
    assert(!section.includes(data.venue));
  }else{
    assert(section.includes('class="lead"'));
    assert.equal((section.match(/<p[ >]/g)||[]).length,2,id);
  }
  assert(/^<section [^>]+ hidden>/.test(section));
  assert(!/<[^>]+\s(?:hidden|inert)(?:[\s=>])/.test(section.slice(section.indexOf('>')+1)));
}
assert(scene.includes('time.dateTime=')&&scene.includes('clockLabel(e.start)'));
assert(!/turnWords|composeStops|passageFrame/.test(journey));
assert(!/overflow-y:\s*(?:auto|scroll)/.test(fs.readFileSync(folder+'edition.css','utf8')));
for(const line of ['Nisha &amp; Deelip Suryawanshi','Dr. Meenakshi &amp; Dr. Parthasarathy'])assert(html.includes(line));
assert.equal(chapters.filter(([s])=>s.includes('data-event="wedding"')).length,1);
assert(!html.includes('Time to be announced'));
assert.equal((html.match(/ onwards<\/span>/g)||[]).length,6);
assert.equal((chapters.map(m=>m[0]).join('').match(/Muhurtham ·/g)||[]).length,1);
assert(data.events.every(e=>/^(?:[01][0-9]|2[0-3]):[0-5][0-9]$/.test(e.start)));
assert(data.events.every(e=>e.onwards));
assert(html.includes('Muhurtham · 10:00 AM onwards'));
assert.equal(data.events.find(e=>e.id==='wedding').start,'10:00');
assert.equal(data.events.find(e=>e.id==='wedding').title,'Muhurtham');
assert(html.includes('<h2 id="weddingTitle">Muhurtham</h2>'));
assert.equal(data.bride,'Dr. Raksha');
assert(html.includes('<span>Dr. Raksha</span>'));
assert.equal((letter.match(/Dr[.] Raksha/g)||[]).length,1);
for(const [section,id] of chapters)if(id!=='letter'&&id!=='invitation')assert(!section.includes('Dr. Raksha'),id);
assert(!html.includes('Dr. Dr.'));
assert(html.includes('id="continueGuide"')&&journey.includes("$('#continueGuide').onclick"));
assert(!/Save both dates|All five celebrations/.test(html));
assert(!/id="menu"|<dialog|letterbook|full invitation|showModal/i.test(html+scene+journey+cfg));
assert(html.includes('id="clock"')&&html.includes('id="parchment"'));
assert(html.includes('Your presence is our greatest gift.')&&html.includes('Come as guests, leave as family.'));
assert(!/rsvp|will you be joining us|let our families know/i.test(html+scene+journey+cfg));
assert.deepEqual(Object.keys(data.timing),['opening',...ids.slice(0,-1)]);
const closing=chapters.at(-1)[0];
assert(closing.includes('data-art="venue"'));
assert(closing.includes('class="credit" href="https://alottt.com"') && closing.includes('Designed by <b>Alottt</b>'));
assert(closing.includes('href="#invitation" class="return"'));
assert(fs.statSync(folder+data.audio).size>1000000);
assert(data.maps.startsWith('https://'));
console.log('Verified inline ceremony texts, closing messages, calendar controls, music and map.');

// Loading checks exercise the generated deployment, including the fallback path.
assert(!/<link rel="stylesheet"|<script defer src=/.test(html));
assert((html.match(/data:image\/webp;base64,/g)||[]).length>=12);
assert(html.includes('data:font/woff2;base64,')&&html.includes('data:image/svg+xml;base64,'));
assert(!html.includes('wait(11500)')&&!html.includes('wait(3500)'));
assert(fs.statSync(folder+'mattes.css').size>0);
const sound=fs.readFileSync(folder+'sound.js','utf8');
assert(sound.includes("audio.preload='none'"));
assert(html.indexOf('data-entry="sound.js"')<html.indexOf('el.endStartup='),'Audio hooks must be ready at the first tap');
assert(html.indexOf('data-entry="config.js"')<html.indexOf('data-entry="sound.js"'));
assert(html.indexOf('data-entry="sound.js"')>html.indexOf('id="music"'));
assert(sound.includes("assets/audio/entry.mp3") && fs.statSync(folder+'assets/audio/entry.mp3').size>1000000);
assert(!journey.includes('setTimeout(beginMedia,1600)'));
for(const variant of ['overture','overture-wide','overture-small']){
  const link='href="releases/'+info.release+'/assets/fast/'+variant+'.avif"';
  assert(html.indexOf(link)>0 && html.indexOf(link)<html.indexOf('</head>'),'Preload in document head for '+variant);
}
assert(!html.includes('href="releases/'+info.release+'/assets/walk.webp"'));
for(const file of manifest.filter(f=>f.endsWith('.avif'))){
 const bytes=fs.readFileSync(folder+file);
 assert.equal(bytes.toString('ascii',4,12),'ftypavif',file);
}
for(const file of ['overture','walk','haldi','mehendi','bangles','sangeet','wedding','couple','reception']){
 assert(manifest.includes('assets/fast/'+file+'-small.avif'));
}
const settings=require('./vercel.json');
assert.equal(settings.outputDirectory,'invitation-dist');
assert(settings.headers.some(h=>h.source==='/releases/(.*)'&&h.headers[0].value.includes('immutable')));
assert(!settings.headers.some(h=>h.source==='/'&&h.headers[0].value.includes('immutable')));
console.log('Verified the inline cover, fallbacks, responsive assets and cache policy.');
