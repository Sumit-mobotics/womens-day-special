export interface Question {
  id: number;
  question: string;
  emoji: string;
  color: string;
  gradient: string;
  answers: string[];
  photoMessage: string;
  subMessage: string;
  photo: string; // place your photo filenames in /public/photos/
}

export const questions: Question[] = [
  {
    id: 1,
    question: "What makes you smile every single day? 🌸",
    emoji: "🌸",
    color: "#e91e8c",
    gradient: "from-pink-100 via-rose-50 to-purple-100",
    answers: [
      "My dreams & goals",
      "The people I love",
      "Little things in life",
      "My own strength",
    ],
    photo: "/photos/photo1.jpg",
    photoMessage: "That smile of yours? It lights up every room you walk into.",
    subMessage:
      "You radiate warmth, joy, and beauty — not just on the outside, but deep in your soul. Keep smiling, always. 💕",
  },
  {
    id: 2,
    question: "Which word best describes your inner strength? 💪",
    emoji: "💎",
    color: "#9c27b0",
    gradient: "from-purple-100 via-pink-50 to-rose-100",
    answers: [
      "Unstoppable",
      "Resilient",
      "Fearless",
      "Limitless",
    ],
    photo: "/photos/photo2.jpg",
    photoMessage: "Strong, powerful, and absolutely magnificent — that's YOU.",
    subMessage:
      "Every challenge you've faced has only made you more brilliant. The world is better because of your strength. 🌟",
  },
  {
    id: 3,
    question: "What is your superpower? ✨",
    emoji: "✨",
    color: "#f9a825",
    gradient: "from-yellow-50 via-pink-50 to-rose-100",
    answers: [
      "My kindness & empathy",
      "My intelligence & wisdom",
      "My creativity & art",
      "My love & compassion",
    ],
    photo: "/photos/photo3.jpg",
    photoMessage: "Your superpower makes this world a more beautiful place.",
    subMessage:
      "You are extraordinary in ways you don't even realize. Never stop sharing your gifts with the world. 💫",
  },
  {
    id: 4,
    question: "What does this special day mean to you? 🌹",
    emoji: "🌹",
    color: "#c2185b",
    gradient: "from-rose-100 via-pink-100 to-purple-100",
    answers: [
      "Celebrating my journey",
      "Honoring all women",
      "A reminder of my worth",
      "A day full of love",
    ],
    photo: "/photos/photo4.jpg",
    photoMessage: "Every day, you remind us why women are truly magical.",
    subMessage:
      "You deserve all the celebrations, all the love, and all the flowers — not just today, but every single day. 🌺",
  },
];
