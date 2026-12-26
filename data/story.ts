// The walkthrough script, in page order. Keep every claim true.
// target = id of a home section ("" = top). depth = how far into that section (0 to 1).
export type Beat = {
  chapter: string;
  target: string;
  depth?: number;
  text: string;
  stat?: { from: number; to: number; decimals: number; suffix?: string; label: string };
};

export const story: Beat[] = [
  { chapter: "Hello", target: "", text: "Hey, I'm Yashmit, a final-year AI & ML diploma student. Let me show you around." },
  {
    chapter: "First steps",
    target: "work",
    text: "In July 2026 I started with the basics: a model that reads handwritten digits.",
    stat: { from: 0, to: 98.24, decimals: 2, suffix: "%", label: "MNIST accuracy" },
  },
  {
    chapter: "Levelling up",
    target: "numbers",
    text: "My baseline CNN for waste sorting was weak. Our team's best ideas pushed it way up.",
    stat: { from: 69.7, to: 92.99, decimals: 2, suffix: "%", label: "test accuracy, team of 7" },
  },
  {
    chapter: "Levelling up",
    target: "numbers",
    text: "My pothole detector nearly failed on UK photos. So I fine-tuned it. Better, still not great.",
    stat: { from: 0.02, to: 0.218, decimals: 3, label: "pothole AP50, UK photos" },
  },
  { chapter: "What broke", target: "lab", text: "Things break. I once leaked an API key, so I rotated it. Flip a card for more." },
  { chapter: "Right now", target: "about", text: "Right now I'm on AnnaDaan. The food freshness CNN is the piece still left." },
  { chapter: "The road", target: "journey", depth: 0.1, text: "It started in March 2024: school done, diploma next." },
  { chapter: "The road", target: "journey", depth: 0.9, text: "Then came hackathons, programs and a lot of building." },
  { chapter: "Say hi", target: "contact", text: "That's the tour. If something caught your eye, say hi." },
];
