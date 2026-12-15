// Edit the words and photos here. Nothing else needs to change.
window.CARD = {
  name: "Madu",
  nickname: "Manika",
  age: 26,
  unlockAt: "2026-12-16T00:00:00+05:30",   // the card stays locked until this moment (Sri Lanka time)
  date: "16 December 2026",
  from: "Your Madu",                         // sign-off on the saved card: change to your name

  // ---- QUIZ: EDIT THESE so every answer is true for you two. "answer" is the position of the right option, starting at 0.
  quiz: [
    { q: "When did I say I love you for the first time?", options: ["March 21", "March 16", "March 02", "March 23"], answer: 3 },
    { q: "When we first met to talk at the beach, was I wearing glasses?", options: ["No, you weren't wearing them at all", "Yes, the whole time", "You started with them on, then took them off", "Can't remember"], answer: 2 },
    { q: "What is the one thing about you that attracts me to you the most, every single day, all the time?", options: ["Your smile", "Your hair", "Kumarii", "All of the above and more"], answer: 3, yes: "Obviously! But KUMARI mmmm " },
    { q: "How old are you turning today?", options: ["24", "25", "26", "27"], answer: 2 },
    { q: "How much do I love you?", options: ["A lot", "More than words can say", "To the moon and back", "All of the above"], answer: 3, yes: "Correct. Always all of the above ❤️", no: "Wrong! The answer is all of the above ❤️" }
  ],
  quizResults: [
    "Not perfect, but I love you anyway. More memories to make! 💖",
    "So close! You know me well. 💞",
    "Perfect score! You know us better than anyone. 🏆"
  ],

  music: "music.mp3", // replace this file to use your own song

  message: "Happy 26th, my Manika! You make ordinary days feel special just by being in them. I hope this year gives you as much joy as you give me. I love you more than words can say. ❤️",

  letter: [
    "My dearest Manika,",
    "Today is all about you: your smile, your kind heart, and that little look you give me that says more than any words.",
    "We have shared so many moments, from silly photos to proud ones in our graduation gowns. My favourite part of every one of them is that you were beside me.",
    "Thank you for believing in me, for putting up with me, and for making life so much softer.",
    "I wish you good health, big dreams coming true and endless reasons to laugh. And I hope I get to be there for every birthday after this one.",
    "Happy birthday, Madu. I love you, today and always.",
    "Forever yours ❤️"
  ],

  // For a video add: { type: "video", src: "photos/clip1.mp4", caption: "..." }
  memories: [
    { src: "photos/01.jpg", caption: "Where the cuteness started" },
    { src: "photos/02.jpg", caption: "Tiny smiles" },
    { src: "photos/03.jpg", caption: "Little one, big eyes" },
    { src: "photos/04.jpg", caption: "That look" },
    { src: "photos/05.jpg", caption: "Pure elegance" },
    { src: "photos/06.jpg", caption: "Mirror, mirror" },
    { src: "photos/07.jpg", caption: "By the water" },
    { src: "photos/08.jpg", caption: "Us, being us" },
    { src: "photos/09.jpg", caption: "My favourite shoulder buddy" },
    { src: "photos/10.jpg", caption: "Side eye with love" },
    { src: "photos/11.jpg", caption: "We did it!" },
    { src: "photos/12.jpg", caption: "Always proud of you" }
  ]
};
