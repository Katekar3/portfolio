export const about = {
  // Each string is one paragraph. Edit freely.
  paragraphs: [
    "I'm Yashmit, a final-year Diploma student in AI & ML Engineering at Government Polytechnic, Mumbai, graduating around April/May 2027.",
    "I like building ML projects end to end: training the model, then wrapping it in something people can actually use, like a Streamlit app or a dashboard.",
  ],
  // The "where I'm headed" paragraph. Set to null to hide it.
  headingTo:
    "Next up is a BTech through DSE lateral entry in Maharashtra, with an MS in Germany as the long-term plan." as string | null,

  // Where I'm headed, in order
  path: [
    { when: "2027", what: "Diploma in AI & ML", note: "Final year now" },
    { when: "Next", what: "BTech", note: "DSE lateral entry, Maharashtra" },
    { when: "Long term", what: "MS in Germany", note: "The plan" },
  ],

  speaks: ["English", "Hindi", "Marathi", "Kannada", "Telugu"],

  skills: [
    { group: "Languages", items: ["Python", "SQL"] },
    {
      group: "ML",
      items: [
        "PyTorch",
        "TensorFlow",
        "HuggingFace",
        "scikit-learn",
        "CNNs",
        "Transfer Learning",
        "OpenCV",
        "Model Evaluation",
        "YOLO (Ultralytics)",
      ],
    },
    {
      group: "Backend & data",
      items: ["Flask", "FastAPI", "MySQL", "Firebase", "Flask-SQLAlchemy"],
    },
    {
      group: "Web & tools",
      items: [
        "HTML/CSS/JS",
        "Tailwind",
        "React",
        "Vite",
        "Capacitor",
        "Streamlit",
        "Git/GitHub",
        "Render",
        "Colab",
      ],
    },
  ],
};
