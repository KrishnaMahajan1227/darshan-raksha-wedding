// Local wedding times use the India time zone. Leave unconfirmed dates and times blank.
const invitation = {
  groom:"Darshan", bride:"Raksha",
  venue:"The Tamarind Tree", city:"Bengaluru",
  address:"88, Avalahalli, Anjanapura Post, JP Nagar 9th Phase, Kanakapura Road, Bengaluru, Karnataka – 560108",
  maps:"https://www.google.com/maps/search/?api=1&query=The%20Tamarind%20Tree%2C%20Kanakapura%20Road%2C%20Bengaluru",
  photo:"assets/couple.jpg", position:"50% 45%", siteUrl:"",
  audio:"assets/audio/song.mp3", localStartSeconds:20,
  song:"https://music.youtube.com/watch?v=xOieuWZmhYc", startSeconds:20,
  autoplay:true,
  // Reading times in seconds. The last illustration stays open for guests.
  timing:{opening:6.7,invitation:18,letter:10.6,date:7.5,couple:16,haldi:21,mehendi:20,bangles:21,sangeet:21,wedding:42,venue:60},
  pendingTime:"Time to be announced",
  events:[
    {
      id:"haldi", title:"Haldi Ceremony", prelude:"A Golden Beginning",
      date:"2027-02-21", start:"", end:"",
      paragraphs:[
        "A little turmeric, a lot of laughter, and blessings in every touch.",
        "As we begin the festivities, let us gather to shower Darshan and Raksha with love, happiness and good wishes. May the golden hues of Haldi bring warmth, prosperity and radiance to the journey that lies ahead.",
        "Come dressed in sunshine and ready for a celebration filled with smiles, laughter and beautiful memories."
      ]
    },
    {
      id:"mehendi", title:"Mehendi Ceremony", prelude:"Where Art Meets Tradition",
      date:"2027-02-21", start:"", end:"",
      paragraphs:[
        "Intricate patterns, vibrant colours and a little magic woven into every design.",
        "Mehendi is more than an adornment. It is a celebration of love, togetherness and the beautiful traditions that make a wedding unforgettable.",
        "Join us for an afternoon of colours, conversations and heartfelt moments as we celebrate this beautiful tradition with Darshan and Raksha."
      ]
    },
    {
      id:"bangles", title:"Bangle Ceremony", prelude:"A Circle Of Love & Blessings",
      date:"2027-02-21", start:"", end:"",
      paragraphs:[
        "A gentle chime, a touch of tradition, and wishes for a lifetime of happiness.",
        "The beautiful tradition of adorning bangles symbolises new beginnings, joy and the blessings of loved ones. Each bangle carries a wish, each colour tells a story, and every moment becomes a cherished memory.",
        "Join us as we celebrate this special ritual and surround Raksha with love and blessings."
      ]
    },
    {
      id:"sangeet", title:"Sangeet Night", prelude:"An Evening Of Rhythm, Joy & Togetherness",
      date:"2027-02-21", start:"", end:"",
      paragraphs:[
        "When families become one, the music gets louder and the celebrations get brighter.",
        "An evening of melodies, dance, laughter and unforgettable performances awaits. From heartfelt moments to joyful celebrations, let us come together to make memories that will be spoken about for years to come.",
        "Bring your smiles, your dancing shoes and your love. The evening belongs to all of us!"
      ]
    },
    {
      id:"wedding", title:"Vedic Vivaha", prelude:"A Sacred Promise. A Timeless Bond.",
      date:"2027-02-22", start:"10:00", end:"",
      paragraphs:[
        "Some promises are made with words. The most beautiful ones are made with the blessings of the divine, the love of family and the sacredness of tradition.",
        "As Darshan and Raksha come together to begin their married life, we invite you to witness the sacred rituals and bless their union.",
        "May their journey be filled with understanding, companionship, prosperity and everlasting love."
      ],
      muhurtham:[
        "A sacred hour. A divine blessing. A beginning for a lifetime.",
        "With the grace of the Almighty and the blessings of our elders, we invite you to join us for the auspicious Muhurtham as Darshan and Raksha unite in marriage.",
        "May this sacred moment mark the beginning of a life filled with harmony, abundance, good fortune and endless togetherness.",
        "Your presence and blessings will make this sacred occasion truly complete."
      ]
    }
  ]
};
