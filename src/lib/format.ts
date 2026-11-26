import type {Ceremony} from '../config/invitation';
export const showDate=(date:string)=> date ? new Date(`${date}T12:00:00`).toLocaleDateString('en-IN',{weekday:'long',day:'numeric',month:'long',year:'numeric'}) : 'Date to be announced';
export const showTime=(e:Ceremony)=>e.startTime ? `${e.startTime}${e.endTime?' – '+e.endTime:''} IST`:'Time to be announced';
export const showVenue=(e:Ceremony)=>e.venue||'Venue to be announced';
export const safeMaps=(s:string)=>{try{const u=new URL(s);return u.protocol==='https:'&&(u.hostname.endsWith('google.com')||u.hostname.endsWith('goo.gl')||u.hostname.endsWith('google.co.in'))?u.toString():'';}catch{return '';}};
