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
  autoplay:true, timing:{opening:6.7,invitation:5.8,letter:6.9,date:6.8,couple:6.4,haldi:7.4,mehendi:7.4,bangles:7.4,sangeet:8.1,wedding:9.2},
  // Leave start and end empty until confirmed. Example only: start:"16:30", end:"18:00".
  // Enter India time in 24-hour HH:MM. End is optional. An earlier end is the next morning.
  pendingTime:"Time to follow",
  events:[
    {id:"haldi", prelude:"A little mischief", title:"Haldi", date:"2027-02-21", start:"", end:"", dress:"", colour:"",
     line:"A little on his cheek. A little on hers. The rest is anyone’s guess."},
    {id:"mehendi", prelude:"A hidden name", title:"Mehendi", date:"2027-02-21", start:"", end:"", dress:"", colour:"",
     line:"Somewhere in those little vines is his name. She won’t give him a hint."},
    {id:"bangles", prelude:"Green glass & gold", title:"Bangle Ceremony", date:"2027-02-21", start:"", end:"", dress:"", colour:"",
     line:"He slips on the first green bangle. She lifts her wrist to hear it sing."},
    {id:"sangeet", prelude:"Under the lights", title:"Sangeet", date:"2027-02-21", start:"", end:"", dress:"", colour:"",
     line:"“Just one song,” they said. Then the music started."},
    {id:"wedding", prelude:"Reshimgath", title:"The Wedding", date:"2027-02-22", start:"", end:"", dress:"", colour:"",
     line:"As we take each other’s hands, we’d love to look up and see you there."}
  ]
};
