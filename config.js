// Dates use YYYY-MM-DD. Optional start and end are 24-hour HH:MM in India.
const invitation = {
  groom:"Darshan", bride:"Raksha",
  venue:"The Tamarind Tree", city:"Bengaluru",
  address:"88, Avalahalli, Anjanapura Post, JP Nagar 9th Phase, Kanakapura Road, Bengaluru, Karnataka 560108",
  maps:"https://www.google.com/maps/search/?api=1&query=The%20Tamarind%20Tree%2C%20Kanakapura%20Road%2C%20Bengaluru",
  photo:"", position:"50% 45%", siteUrl:"",
  audio:"", localStartSeconds:20, // Example path "assets/audio/song.mp3". Use 0 for a trimmed track.
  song:"https://music.youtube.com/watch?v=xOieuWZmhYc", startSeconds:20,
  events:[
    {id:"haldi", title:"Haldi", subtitle:"A Golden Beginning", date:"2027-02-21", start:"", end:"", dress:"", colour:"",
     line:"Join us for a little turmeric, a lot of laughter and the blessings of everyone we love."},
    {id:"mehendi", title:"Mehendi", subtitle:"Patterns of Joy", date:"2027-02-21", start:"", end:"", dress:"", colour:"",
     line:"Sit with us in the shade as henna blooms on our hands and stories pass between friends."},
    {id:"bangles", title:"Bangle Ceremony", subtitle:"Adorned with Love", date:"2027-02-21", start:"", end:"", dress:"", colour:"",
     line:"Bring your blessings for Raksha as the first bangles slip onto her wrists."},
    {id:"sangeet", title:"Sangeet", subtitle:"An Evening in Rhythm", date:"2027-02-21", start:"", end:"", dress:"", colour:"",
     line:"Come dance with us under the lights as our families take the stage."},
    {id:"wedding", title:"The Wedding", subtitle:"The Beginning of Forever", date:"2027-02-22", start:"", end:"", dress:"", colour:"",
     line:"Be with us as we take our vows by the sacred fire."}
  ]
};
