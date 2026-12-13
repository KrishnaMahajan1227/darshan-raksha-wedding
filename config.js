// Dates use YYYY-MM-DD. Optional start and end are 24-hour HH:MM in India.
const invitation = {
  groom:"Darshan", bride:"Raksha",
  venue:"The Tamarind Tree", city:"Bengaluru",
  address:"88, Avalahalli, Anjanapura Post, JP Nagar 9th Phase, Kanakapura Road, Bengaluru, Karnataka 560108",
  maps:"https://www.google.com/maps/search/?api=1&query=The%20Tamarind%20Tree%2C%20Kanakapura%20Road%2C%20Bengaluru",
  photo:"assets/couple.jpg", position:"50% 45%", siteUrl:"",
  audio:"assets/audio/song.mp3", localStartSeconds:20, // Example path "assets/audio/song.mp3". Use 0 for a trimmed track.
  song:"https://music.youtube.com/watch?v=xOieuWZmhYc", startSeconds:20,
  events:[
    {id:"haldi", title:"Haldi", date:"2027-02-21", start:"", end:"", dress:"", colour:"",
     line:"Bring your blessings and leave with a little haldi on your hands."},
    {id:"mehendi", title:"Mehendi", date:"2027-02-21", start:"", end:"", dress:"", colour:"",
     line:"Stay for the stories we’ll share while the henna dries."},
    {id:"bangles", title:"Bangle Ceremony", date:"2027-02-21", start:"", end:"", dress:"", colour:"",
     line:"Join our families as Raksha slips on her wedding bangles."},
    {id:"sangeet", title:"Sangeet", date:"2027-02-21", start:"", end:"", dress:"", colour:"",
     line:"We’ve saved a place for you on the dance floor."},
    {id:"wedding", title:"The Wedding", date:"2027-02-22", start:"", end:"", dress:"", colour:"",
     line:"Please bless us as we take our vows by the sacred fire."}
  ]
};
