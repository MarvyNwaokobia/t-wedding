/*
  ✿ EVERYTHING ABOUT THE WEDDING LIVES HERE ✿
  Change the words between the quotes, save, and refresh the page.
  (The WhatsApp link preview is set separately, at the top of index.html.)

  Everything below is SAMPLE content until the real details are filled in.
*/
window.WEDDING = {
  bride: "Bride",
  groom: "Groom",
  hashtag: "#ForeverBegins",

  date: "2027-04-17",        // year-month-day
  utcOffset: "+01:00",       // +01:00 is Nigeria time

  verse: { text: "I found him whom my soul loveth.", source: "Song of Solomon 3:4" },

  welcome:
    "With hearts full of joy, we are so happy you're here to celebrate the day we say “I do”. Here is how our day will unfold.",

  /*
    PHOTOS: these are free stock pictures standing in for yours.
    Put your own into the "photos" folder and change the file names here.
  */
  heroPhoto: "photos/hands.jpg",
  collage: [
    { src: "photos/together.jpg", caption: "us, always" },
    { src: "photos/rings.jpg", caption: "the rings" },
    { src: "photos/chairs.jpg", caption: "forever & always" },
    { src: "photos/cake.jpg", caption: "sweet things" },
  ],

  // Our love story: swap these lines for your own
  story: [
    { when: "Chapter one", title: "One little hello", text: "Every love story has a first page. This is where ours began." },
    { when: "Chapter two", title: "The big question", text: "A ring, a racing heart and the easiest yes in the world." },
    { when: "Chapter three", title: "Forever starts now", text: "And now we get to say “I do” with our favourite people around us." },
  ],

  // The card game guests can play
  dares: [
    "Dance like it is your own wedding.",
    "Take a selfie with someone you just met and post it with our hashtag.",
    "Tell the couple your best marriage advice in five words.",
    "Compliment the outfit of the person beside you.",
    "Raise your glass and shout “To love!”",
    "Teach someone your favourite dance move.",
    "Say a short prayer or wish for the newlyweds.",
  ],

  /*
    Order of activities. Times are 24-hour ("14:30" = 2:30 PM).
    Icons: church, rings, camera, door, mic, couple, dinner, cake,
           toast, dance, bouquet, gift, heart
  */
  parts: [
    {
      name: "The Ceremony",
      venue: "Church / Ceremony Venue",
      address: "Street address, City",
      events: [
        { time: "10:00", title: "Arrival of Guests", note: "Find a seat and settle in", icon: "door" },
        { time: "10:30", title: "Bridal Procession", note: "All rise for the bride", icon: "bouquet" },
        { time: "11:00", title: "Exchange of Vows & Rings", note: "The moment we've been waiting for", icon: "rings" },
        { time: "12:00", title: "Signing & Blessing", note: "Officially one", icon: "church" },
        { time: "12:30", title: "Photographs", note: "Smile with the newlyweds", icon: "camera" },
      ],
    },
    {
      name: "The Reception",
      venue: "Reception Hall",
      address: "Street address, City",
      events: [
        { time: "14:00", title: "Welcome & Opening Prayer", note: "Your MC takes the floor", icon: "mic" },
        { time: "14:30", title: "Grand Entrance of the Couple", note: "On your feet and cheer!", icon: "couple" },
        { time: "15:00", title: "Refreshments", note: "Eat, drink and be merry", icon: "dinner" },
        { time: "15:45", title: "Cutting of the Cake", note: "The sweetest part", icon: "cake" },
        { time: "16:00", title: "Toast to the Couple", note: "Raise your glasses", icon: "toast" },
        { time: "16:15", title: "First Dance", note: "Then join us on the floor", icon: "dance" },
        { time: "17:00", title: "Presentation of Gifts", note: "With love and gratitude", icon: "gift" },
        { time: "17:30", title: "Vote of Thanks & Closing", note: "Go with our love", icon: "heart" },
      ],
    },
  ],

  dressCode: {
    note: "We'd love to see you in our colours",
    colours: [
      { name: "Emerald", hex: "#0f5c45" },
      { name: "Gold", hex: "#c9a45c" },
      { name: "Ivory", hex: "#f1e6cc" },
      { name: "Sage", hex: "#9caf88" },
    ],
  },
};
