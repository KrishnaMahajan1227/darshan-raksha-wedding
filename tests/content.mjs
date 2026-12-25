import fs from 'node:fs';
const files=['src/config/invitation.ts','src/App.tsx','index.html'];
for(const p of files)if(!fs.existsSync(p))throw Error('Missing '+p);
const cfg=fs.readFileSync(files[0],'utf8'),app=fs.readFileSync(files[1],'utf8');
for(const s of ["brideName:'Dr. Raksha'","groomName:'Darshan'","weddingDate:'2027-02-22'",'coupleYoutubeWatchUrl','haldi','mehendi','bangles','sangeet','wedding'])if(!cfg.includes(s))throw Error('Missing configuration: '+s);
if(/\brsvp\b|attendance.?form|guest.?count/i.test(cfg+app))throw Error('RSVP-like implementation found');
console.log('PASS: names, dates, ceremonies, YouTube slot and no RSVP');
