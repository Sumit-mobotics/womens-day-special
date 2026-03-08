export interface HeartItem {
  id: number;
  emoji: string;
  color: string;
  isSpecial?: boolean;
  // photo hearts (1–4)
  photo?: string;
  caption?: string;
  message?: string;
}

export const hearts: HeartItem[] = [
  {
    id: 1,
    emoji: "💖",
    color: "#e91e8c",
    photo: "/photos/photo1.jpg",
    caption: "My favourite girl 🌸",
    message: "That smile of yours lights up every single room. You don't even know how beautiful you are.",
  },
  {
    id: 2,
    emoji: "💗",
    color: "#9c27b0",
    photo: "/photos/photo2.jpg",
    caption: "Pure magic ✨",
    message: "Every challenge you've faced has carved you into the most magnificent person I know.",
  },
  {
    id: 3,
    emoji: "💕",
    color: "#f9a825",
    photo: "/photos/p-3.jpg",
    caption: "She's everything 💛",
    message: "You are extraordinary in ways you don't even realize. The world is simply better with you in it.",
  },
  {
    id: 4,
    emoji: "💓",
    color: "#c2185b",
    photo: "/photos/photo4.jpg",
    caption: "My whole world 🌺",
    message: "You deserve all the love in the universe — not just today, but every single day without exception.",
  },
  {
    id: 5,
    emoji: "💞",
    color: "#e91e8c",
    isSpecial: true,
    message: `
They celebrate a woman's strength, 
Her courage, and her grace. 
They talk of all she can achieve, 
The beauty of her face. 

But when I think of all these things, 
I don't think far and wide. 
I just look at the woman 
Who's always by my side. 

For you are every definition 
Of a woman, strong and true. 
And my favorite thing about this day 
Is getting to celebrate you. 

Happy Women's Day, beautiful. 🌹`,
  },
];
