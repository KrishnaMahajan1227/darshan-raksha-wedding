/** The old temple footage is intentionally not used. Check the new courtyard art. */
import {readFileSync,existsSync,statSync} from 'node:fs';
const files=['entrance.webp','entrance-mobile.webp','courtyard-detail.webp','turmeric-bowl.svg','mehendi-prop.svg','bangle-prop.svg','sangeet-lamps.svg','flower-mandap.svg','kolam.svg'];
for(const f of files){const p='public/media/scenes/'+f;if(!existsSync(p)||statSync(p).size<100)throw Error('Missing scene image '+p);console.log(f,Math.round(statSync(p).size/1024)+' KB')}
console.log('Courtyard artwork ready. No video regeneration or conversion required.');
