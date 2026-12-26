// Measured results only, typed by hand. Keep in sync with data/projects.ts.
export const results = [
  { slug: "waste-classification", value: "92.99%", label: "test accuracy, Waste Classification" },
  { slug: "road-damage-detection", value: "0.453", label: "pothole AP50, India test" },
  { slug: "annadaan", value: "~30%", label: "lower MAE than naive, simulated data" },
  { slug: "waste-classification", value: "0.9359", label: "macro-F1, Waste Classification" },
  { slug: "learning-path", value: "98.24%", label: "MNIST accuracy" },
  { slug: "learning-path", value: "90.54%", label: "Fashion-MNIST accuracy" },
  { slug: "learning-path", value: "88.4%", label: "DistilBERT sentiment accuracy" },
];

// max = full width of the bar, so every bar is drawn to an honest scale
export const moved = [
  {
    slug: "waste-classification",
    title: "Waste Classification",
    metric: "Test accuracy (team of 7)",
    before: { value: 69.7, text: "69.7%", label: "Baseline CNN" },
    after: { value: 92.99, text: "92.99%", label: "Final config" },
    max: 100,
    note: "Transfer learning plus the team's best ideas.",
  },
  {
    slug: "road-damage-detection",
    title: "Road Damage Detection",
    metric: "Pothole AP50 on UK photos",
    before: { value: 0.02, text: "0.020", label: "Trained on India only" },
    after: { value: 0.218, text: "0.218", label: "Fine-tuned on India + UK" },
    max: 1,
    note: "Much better, still low: it finds about 3 in 10 potholes there.",
  },
  {
    slug: "annadaan",
    title: "AnnaDaan forecasting",
    metric: "Forecast error (MAE), lower is better",
    before: { value: 6.03, text: "6.03", label: "Naive: same as yesterday" },
    after: { value: 4.07, text: "4.07", label: "Random Forest" },
    max: 6.03,
    note: "Simulated data, not real donations.",
  },
];
