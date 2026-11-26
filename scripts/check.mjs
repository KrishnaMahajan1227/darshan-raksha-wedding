import fs from 'node:fs';
const required=['index.html','src/App.tsx','src/styles.css','src/config/invitation.ts','public/media/couple/bride.jpg','public/media/couple/groom.jpg','public/og-image.jpg'];
for(const x of ['arrival','invitation','couple','film','haldi','mehendi','bangles','sangeet','wedding','venue','closing'])for(const y of ['desktop','mobile'])required.push(`public/media/new-scenes/${x}-${y}.webp`);
let errors=0;for(const f of required){if(!fs.existsSync(f)){console.error('MISSING',f);errors++}}
const c=fs.readFileSync('src/config/invitation.ts','utf8'),a=fs.readFileSync('src/App.tsx','utf8');
for(const [s,n] of [["brideName:'Raksha'",'Bride'],["groomName:'Darshan'",'Groom'],["weddingDate:'2027-02-22'",'Wedding date'],['coupleYoutubeWatchUrl','YouTube field']])if(!c.includes(s)){console.error('MISSING',n);errors++}
if(/guest.?count|rsvp|attendance.?form/i.test(c+a)){console.error('RSVP or guest-tracking code found');errors++}
for(const e of ['haldi','mehendi','bangles','sangeet','wedding'])if(!c.includes(`id:'${e}'`)){console.error('MISSING ceremony',e);errors++}
console.log(errors?'FAIL: '+errors+' blocking issues':'PASS: all required source, artwork, portraits and dates present');process.exit(errors?1:0);
