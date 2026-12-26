// Life-path milestones, taken from the resume. One entry each, nothing invented.
// date = SORT ONLY (YYYY-MM-DD). label = what visitors see.
// month ("YYYY-MM", optional) = projects dated in that month show as small chips on the card.
// Put it on ONE milestone per month so chips don't repeat.

export type Milestone = {
  id: string;
  date: string;
  month?: string;
  label: string;
  kind: string;
  title: string;
  place?: string;
  detail: string;
  stat?: { value: string; label: string };
};

export const milestones: Milestone[] = [
  {
    id: "ssc",
    date: "2024-03-01",
    label: "March 2024",
    kind: "Education",
    title: "Class 10 (SSC)",
    place: "Gyan Kendra Secondary School (MSBSHSE)",
    detail: "Finished school, then started the diploma in AI & ML.",
    stat: { value: "89.6%", label: "SSC score" },
  },
  {
    id: "diploma",
    date: "2024-07-01", // sort only, the real start month isn't on the resume
    label: "2024–2027",
    kind: "Education",
    title: "Diploma in AI & ML",
    place: "Government Polytechnic, Mumbai (MSBTE)",
    detail: "Final-year student, graduating in 2027 (expected).",
    stat: { value: "90.78%", label: "Semester 4" },
  },
  {
    id: "codeamble",
    date: "2026-07-01", // sort only
    month: "2026-07",
    label: "Jul 2026",
    kind: "Hackathon",
    title: "CODEAMBLE 2026, National Level Hackathon",
    place: "Team Neural Nomads",
    detail: "Round 2 participant in the Smart Cities & Mobility track.",
  },
  {
    id: "google-sap",
    date: "2026-07-02", // sort only
    label: "Jul 2026",
    kind: "Program",
    title: "Google Student Ambassador Program 2026",
    detail:
      "Two challenges: a virtual interview round on product understanding, and a Freshers' Party Night event-planning challenge using Gemini.",
  },
  // NEXT MILESTONES GO ABOVE THIS LINE
];
