export const proposalCopy = {
  recipient: "Truchuu Baby",
  sender: "Sandeep",
  heroTitle: "Heyyy, Truchuu Babyy! ❤️",
  heroSubtitle: "It's Sandeep. I have something special to tell you...",
  proposalQuestion: "Truchuu Baby, will you marry me? 💍❤️",
  proposalSubtext:
    "Today, I'm not asking for a perfect future. I'm asking for a chance to build a beautiful one together.",
  yesTitle: "You just made me the happiest person in the world! ❤️",
  yesMessage:
    "Here's to us, our dreams, our little adventures, and a lifetime of choosing each other.",
  waitMessage:
    "Take all the time you need, my favourite human. ❤️ Your feelings matter to me."
};

export const loveJourney = [
  {
    number: "01",
    eyebrow: "A LITTLE THING I HOPE YOU KNOW",
    title: "You are special",
    paragraphs: [
      "Do you know something?",
      "You are the most beautiful girl I have ever met in my life. And I'm not just talking about how you look. There's something about you, your smile, your personality, and the way you make me feel that makes you so special."
    ],
    accent: "rose",
    doodle: "flower"
  },
  {
    number: "02",
    eyebrow: "THE LITTLE THINGS",
    title: "How much you mean to me",
    paragraphs: [
      "I don't think you realise how much I adore you and how happy you make me.",
      "Every little thing about you means so much to me. Even the smallest moments with you feel special, and I honestly love the way you make my world feel different."
    ],
    accent: "lavender",
    doodle: "stars"
  },
  {
    number: "03",
    eyebrow: "A PROMISE FROM MY HEART",
    title: "My promise to you",
    paragraphs: [
      "I know I can't promise to bring you the stars or take the moon down for you.",
      "But I can promise you something more meaningful.",
      "With me, you'll never have to wonder whether you're loved, valued, or cared for. I'll always try my best, go beyond my limits, and do everything I can to make you happy.",
      "I may not be able to give you the whole universe, but I'll always try to make our little world beautiful."
    ],
    accent: "peach",
    doodle: "moon"
  },
  {
    number: "04",
    eyebrow: "THE SIMPLE, HONEST ANSWER",
    title: "Why you?",
    paragraphs: [
      "To be very honest, I really want to marry you.",
      "Because you match my vibes. The way we connect, the way we understand each other, and the way I feel around you is something I have never experienced before.",
      "I feel like you complete a part of me that I never even knew was missing.",
      "With you, everything feels different. And I've never felt this way before."
    ],
    accent: "cherry",
    doodle: "heart"
  }
];

// Add personal photographs to public/images and put their paths here.
// Keep image: null until a real photograph is ready; the page will show
// an illustrated placeholder instead of inventing a shared memory.
export const galleryMemories = [
  {
    id: "memory-one",
    image: null as string | null,
    alt: "A decorated placeholder for a favourite photograph",
    caption: "A little moment worth keeping",
    note: "Add a photo you both love here.",
    artwork: "sunset"
  },
  {
    id: "memory-two",
    image: null as string | null,
    alt: "A decorated placeholder for a favourite photograph",
    caption: "One for the memory box",
    note: "A favourite day, in your own picture.",
    artwork: "flowers"
  },
  {
    id: "memory-three",
    image: null as string | null,
    alt: "A decorated placeholder for a favourite photograph",
    caption: "The kind of day that stays",
    note: "Save a little piece of your story here.",
    artwork: "moon"
  },
  {
    id: "memory-four",
    image: null as string | null,
    alt: "A decorated placeholder for a favourite photograph",
    caption: "More little moments to come",
    note: "Leave this space for the next adventure.",
    artwork: "confetti"
  }
] as const;
