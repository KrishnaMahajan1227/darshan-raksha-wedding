// Dates use YYYY-MM-DD. Optional start and end are 24-hour HH:MM in India.
const invitation = {
  groom:"Darshan", bride:"Raksha",
  venue:"The Tamarind Tree", city:"Bengaluru",
  address:"88, Avalahalli, Anjanapura Post, JP Nagar 9th Phase, Kanakapura Road, Bengaluru, Karnataka 560108",
  maps:"https://www.google.com/maps/search/?api=1&query=The%20Tamarind%20Tree%2C%20Kanakapura%20Road%2C%20Bengaluru",
  photo:"assets/couple.jpg", position:"50% 45%", siteUrl:"",
  audio:"assets/audio/song.mp3", localStartSeconds:20, // Example path "assets/audio/song.mp3". Use 0 for a trimmed track.
  song:"https://music.youtube.com/watch?v=xOieuWZmhYc", startSeconds:20,
  // Seconds to linger on each chapter. The venue stays open.
  autoplay:true, timing:{doors:4.2,invitation:6.2,letter:9,date:7,couple:8.5,haldi:8.8,mehendi:8.8,bangles:8.8,sangeet:10,wedding:11},
  events:[
    {id:"haldi", prelude:"A golden beginning", title:"Haldi", date:"2027-02-21", start:"", end:"", dress:"", colour:"",
     line:"A little turmeric on our cheeks, a little on yours, and laughter all around."},
    {id:"mehendi", prelude:"Love in every line", title:"Mehendi", date:"2027-02-21", start:"", end:"", dress:"", colour:"",
     line:"Somewhere in the patterns on Raksha’s palms, Darshan’s name is waiting to be found."},
    {id:"bangles", prelude:"A circle of blessings", title:"Bangle Ceremony", date:"2027-02-21", start:"", end:"", dress:"", colour:"",
     line:"Come sit beside Raksha as the first bangles slip onto her wrists."},
    {id:"sangeet", prelude:"An evening in rhythm", title:"Sangeet", date:"2027-02-21", start:"", end:"", dress:"", colour:"",
     line:"When the tabla begins, save us a dance. We’ll be looking for you under the lights."},
    {id:"wedding", prelude:"Our sacred vows", title:"The Wedding", date:"2027-02-22", start:"", end:"", dress:"", colour:"",
     line:"As we make our promises by the sacred fire, we’d love to look up and see you there."}
  ]
};
