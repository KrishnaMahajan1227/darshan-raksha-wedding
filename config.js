// Local wedding times use the India time zone. Leave unconfirmed dates and times blank.
const invitation = {
  groom:"Darshan", bride:"Dr. Raksha",
  venue:"The Tamarind Tree", city:"Bengaluru",
  address:"88, Avalahalli, Anjanapura Post, JP Nagar 9th Phase, Kanakapura Road, Bengaluru, Karnataka – 560108",
  maps:"https://www.google.com/maps/search/?api=1&query=The%20Tamarind%20Tree%2C%20Kanakapura%20Road%2C%20Bengaluru",
  photo:"assets/couple.jpg", position:"50% 45%", siteUrl:"",
  audio:"assets/audio/song.mp3", localStartSeconds:20,
  song:"https://music.youtube.com/watch?v=xOieuWZmhYc", startSeconds:20,
  autoplay:true,
  // Reading times in seconds. The last illustration stays open for guests.
  timing:{
    opening:6.7, invitation:12, letter:17, date:7.5, couple:13, haldi:14,
    mehendi:14, bangles:14, sangeet:14, wedding:16,
    venue:15, reception:14
  },
  // Times are in IST. The first five events share the wedding venue.
  events:[
    {id:"haldi", title:"Haldi Ceremony", date:"2027-02-21", start:"09:00", end:"", onwards:true},
    {id:"mehendi", title:"Mehendi Ceremony", date:"2027-02-21", start:"12:00", end:"", onwards:true},
    {id:"bangles", title:"Bangle Ceremony", date:"2027-02-21", start:"15:00", end:"", onwards:true},
    {id:"sangeet", title:"Sangeet Night", date:"2027-02-21", start:"18:30", end:"", onwards:true},
    {id:"wedding", title:"Muhurtham", date:"2027-02-22", start:"10:00", end:"", onwards:true},
    {id:"reception", title:"Wedding Reception", date:"2027-02-26", start:"18:00", end:"", onwards:true,
      venue:"Balani Resorts", city:"Jalgaon",
      address:"Near Raymond Square, Behind Sakal Press, Jalgaon, Maharashtra 425003",
      maps:"https://maps.app.goo.gl/wx5HK21AbNDCwCNu8"}
  ]
};
