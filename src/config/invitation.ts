/** Edit all invitation details here. Empty values intentionally remain placeholders. */
export interface Ceremony {
  id: 'haldi'|'mehendi'|'bangles'|'sangeet'|'wedding';
  title:string; alternateTitle:string; subtitle:string;
  date:string; startTime:string; endTime:string;
  venue:string; address:string; mapsUrl:string;
  dressCode:string; dressCodeColors:string[]; note:string;
  accentTheme:string; icon:string; order:number; optionalLivestreamUrl:string;
}
export const invitation = {
  couple:{brideName:'Dr. Raksha',groomName:'Darshan',displayOrder:'bride-first' as 'bride-first'|'groom-first',brideNativeName:'',groomNativeName:'',brideFamily:'',groomFamily:'',parents:{bride:'',groom:''},blessing:'',sacredInvocation:''},
  wedding:{weddingDate:'2027-02-22',weddingStartTime:'',weddingEndTime:'',weddingVenue:'The Tamarind Tree',weddingAddress:'88, Avalahalli, Anjanapura Post, JP Nagar 9th Phase, Kanakapura Road, Bengaluru, Karnataka 560108',weddingCity:'Bengaluru, Karnataka',weddingMapsUrl:'https://www.google.com/maps/search/?api=1&query=The%20Tamarind%20Tree%2C%20Kanakapura%20Road%2C%20Bengaluru',timeZone:'Asia/Kolkata'},
  events:[
    {id:'haldi',title:'Haldi',alternateTitle:'',subtitle:'The Turmeric Invitation',date:'2027-02-21',startTime:'',endTime:'',venue:'The Tamarind Tree',address:'Bengaluru, Karnataka',mapsUrl:'https://www.google.com/maps/search/?api=1&query=The%20Tamarind%20Tree%2C%20Kanakapura%20Road%2C%20Bengaluru',dressCode:'',dressCodeColors:[],note:'Join us for a joyful gathering of turmeric, blessings, laughter and the warmth of family.',accentTheme:'turmeric',icon:'sun',order:1,optionalLivestreamUrl:''},
    {id:'mehendi',title:'Mehendi',alternateTitle:'',subtitle:'The Botanical Invitation',date:'2027-02-21',startTime:'',endTime:'',venue:'The Tamarind Tree',address:'Bengaluru, Karnataka',mapsUrl:'https://www.google.com/maps/search/?api=1&query=The%20Tamarind%20Tree%2C%20Kanakapura%20Road%2C%20Bengaluru',dressCode:'',dressCodeColors:[],note:'Join us for a beautiful celebration of henna, flowers, laughter and cherished company.',accentTheme:'mehendi',icon:'leaf',order:2,optionalLivestreamUrl:''},
    {id:'bangles',title:'Bangle Ceremony',alternateTitle:'Bangles Bharna',subtitle:'The Heirloom Invitation',date:'2027-02-21',startTime:'',endTime:'',venue:'The Tamarind Tree',address:'Bengaluru, Karnataka',mapsUrl:'https://www.google.com/maps/search/?api=1&query=The%20Tamarind%20Tree%2C%20Kanakapura%20Road%2C%20Bengaluru',dressCode:'',dressCodeColors:[],note:'Together, let us celebrate this cherished tradition with colour, warm wishes and blessings.',accentTheme:'vermilion',icon:'circle',order:3,optionalLivestreamUrl:''},
    {id:'sangeet',title:'Sangeet',alternateTitle:'',subtitle:'The Musical Evening',date:'2027-02-21',startTime:'',endTime:'',venue:'The Tamarind Tree',address:'Bengaluru, Karnataka',mapsUrl:'https://www.google.com/maps/search/?api=1&query=The%20Tamarind%20Tree%2C%20Kanakapura%20Road%2C%20Bengaluru',dressCode:'',dressCodeColors:[],note:'An evening of music, fond memories and joyful celebration awaits. Join us.',accentTheme:'plum',icon:'music',order:4,optionalLivestreamUrl:''},
    {id:'wedding',title:'The Wedding',alternateTitle:'',subtitle:'The Wedding Mahotsav Folio',date:'2027-02-22',startTime:'',endTime:'',venue:'The Tamarind Tree',address:'88, Avalahalli, Anjanapura Post, JP Nagar 9th Phase, Kanakapura Road, Bengaluru, Karnataka 560108',mapsUrl:'https://www.google.com/maps/search/?api=1&query=The%20Tamarind%20Tree%2C%20Kanakapura%20Road%2C%20Bengaluru',dressCode:'',dressCodeColors:[],note:'With the blessings of our families, we request the honour of your presence as we begin our new chapter together.',accentTheme:'ivory',icon:'flower',order:5,optionalLivestreamUrl:''}
  ] as Ceremony[],
  media:{templeVideos:{clips:[] as {desktop:string;mobile:string;endPoster:string}[]},templeStills:[1,2,3,4,5,6].map(i=>({landscape:'/media/scenes/entrance.webp',portrait:'/media/scenes/entrance-mobile.webp'})),portraitStills:[],bridePhoto:'/media/couple/bride.jpg',groomPhoto:'/media/couple/groom.jpg',togetherPhoto:'',coupleFilm:'',coupleFilmPoster:'',coupleYoutubeWatchUrl:'',coupleYoutubeEmbed:'',extraCoupleMoments:[] as string[],audio:'',backgroundSongYoutubeUrl:'https://music.youtube.com/watch?v=xOieuWZmhYc&si=ydAXORKkjul1zLYy&drli=1',backgroundSongStartSeconds:20,photoFocalPoints:{bride:'50% 40%',groom:'50% 37%',together:'50% 50%'}},
  website:{siteUrl:'',language:'en',regionalLanguage:'',theme:'sacred-sangam',hashtag:'',helpContacts:[] as {name:string;phone:string}[],parkingInformation:'',accommodationInformation:'',hideEmptyMedia:false,reducedMotionSettings:'respect'}
};
// Wedding shorthand and the fifth ceremony always resolve to one consistent event.
// Prefer top-level wedding values if present, otherwise take the event's own values.
const resolvedEvents: Ceremony[] = invitation.events.map(e => e.id==='wedding' ? {
  ...e,
  date:invitation.wedding.weddingDate || e.date,
  startTime:invitation.wedding.weddingStartTime || e.startTime,
  endTime:invitation.wedding.weddingEndTime || e.endTime,
  venue:invitation.wedding.weddingVenue || e.venue,
  address:invitation.wedding.weddingAddress || e.address,
  mapsUrl:invitation.wedding.weddingMapsUrl || e.mapsUrl
}:e);
export const sortedEvents = [...resolvedEvents].sort((a,b)=>a.order-b.order);
