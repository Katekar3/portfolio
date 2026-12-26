export type Category = "ML" | "Web" | "Mobile" | "Other";
export type Status = "completed" | "in-progress" | "upcoming";
export type Tier = "flagship" | "solid" | "foundation" | "upcoming";

export type Project = {
  title: string;
  slug: string; // used in the URL: /projects/<slug>
  tagline: string;
  category: Category;
  status: Status;
  tier: Tier;
  featured: boolean; // true = shows on the homepage
  date: string; // "YYYY-MM-DD", drives the timeline order
  dateLabel?: string; // optional display text like "Sept 2026" or "Ongoing"; date still sorts
  role: string;
  team: string;
  problem: string;
  approach: string;
  result: string;
  signatureStat: { value: string; label: string };
  accent: string; // this project's own color (hex)
  tech: string[];
  features: string[];
  challenges: string;
  learnings: string;
  links: {
    github: string | null; // null = "Repository coming soon" (unless extra has links)
    extra?: { label: string; url: string }[]; // optional extra repos, e.g. Foundations
  };
  diagram?: { type: "flow"; nodes: { label: string; sub?: string }[] };
  screenshots?: { src: string; caption: string }[]; // optional, hidden when empty
  growth?: { title: string; steps: { label: string; value: number }[] }; // optional bar strip, values are percentages
  ladder?: {
    modes: string[]; // column headers, e.g. ["SAFE", "ASSISTED", "AUTONOMOUS"]
    note?: string; // optional footnote under the grid
    levels: { level: string; detail?: string; cells: ("auto" | "ask" | "mixed" | "block")[] }[]; // one cell per mode, in the same order
  }; // optional, hidden when empty
};

export const projects: Project[] = [
  {
    title: "Waste Classification Using CNN",
    slug: "waste-classification",
    tagline: "Sorting waste images into 9 classes with a fine-tuned MobileNetV2",
    category: "ML",
    status: "completed",
    tier: "flagship",
    featured: true,
    date: "2026-08-30",
    role: "Co-lead. Built the baseline CNN, ran the Label Smoothing vs Focal Loss experiment, and worked on the Streamlit app (model wiring, bug fixes).",
    team: "Team of 7, co-led with Mukta",
    problem:
      "Classify waste images into 9 classes using the RealWaste dataset (4,752 images), as a college deep learning project.",
    approach:
      "Started with a baseline CNN, then fine-tuned MobileNetV2 using transfer learning with two-phase training. The winning ideas from the team's experiments were combined into the final configuration, with 5-crop test-time augmentation on top.",
    result:
      "92.99% test accuracy and 0.9359 macro-F1, up from 69.7% for the baseline CNN and 84.3% for the early MobileNetV2. The weakest class is Miscellaneous Trash (F1 0.87). Presented and defended live.",
    signatureStat: { value: "92.99%", label: "test accuracy" },
    accent: "#a3e635",
    tech: ["Python", "PyTorch", "MobileNetV2", "Google Colab", "Streamlit", "OpenCV"],
    features: [
      "Upload an image and get a classification with confidence bars",
      "Live webcam detection",
      "Model Specs tab",
      "Light/dark toggle",
    ],
    challenges:
      "Streamlit bugs: CSS leaking out as text, camera Stop-button lag, and a theme toggle crash. Also, a glass tumbler was misclassified because of a domain gap in the dataset.",
    learnings:
      "Transfer learning made the biggest jump, from 69.7% for my baseline CNN to 84.3% with an early MobileNetV2, and combining the team's winning ideas got it to 92.99%. A strong test score doesn't guarantee real-world behaviour: the glass tumbler was misclassified because of a domain gap in the dataset. Wiring the model into Streamlit brought its own bugs, so the app needed debugging too, not just the model.",
    links: { github: "https://github.com/Katekar3/waste-classifier" },
    screenshots: [
      { src: "/screens/waste-classification/1.png", caption: "Live webcam detection: a notebook held up to the camera is classified as Paper" },
      { src: "/screens/waste-classification/2.png", caption: "Upload classification: an uploaded cardboard image is classified as Cardboard" },
      { src: "/screens/waste-classification/3.png", caption: "Live webcam detection: a steel bottle is classified as Metal" },
      { src: "/screens/waste-classification/4.png", caption: "The Model Specs tab, with the specs of the model" },
    ],
    growth: {
      title: "Accuracy at three stages",
      steps: [
        { label: "Baseline CNN", value: 69.7 },
        { label: "Early MobileNetV2", value: 84.3 },
        { label: "Final config + 5-crop TTA", value: 92.99 },
      ],
    },
    diagram: {
      type: "flow",
      nodes: [
        { label: "RealWaste dataset", sub: "9 classes, 4,752 images" },
        { label: "Baseline CNN", sub: "69.7%" },
        { label: "MobileNetV2", sub: "transfer learning, two-phase training" },
        { label: "Final config", sub: "+ 5-crop test-time augmentation" },
        { label: "Streamlit app" },
      ],
    },
  },
  {
    title: "Codinagent (Jarvis)",
    slug: "codinagent",
    tagline: "A personal task-automation agent with a safety policy, running 24/7",
    category: "Other",
    status: "completed",
    tier: "flagship",
    featured: true,
    date: "2026-10-11",
    role: "Solo developer, end to end",
    team: "Solo",
    problem:
      "Heavy projects were stacking up, and boilerplate plus copy-pasting code took a lot of my time. I first wanted to build my own LLM-based coding agent, but my hardware couldn't support it, so I shifted to features it could handle, like a parser and automations such as pasting code from the clipboard straight into files. That grew into a personal task-automation agent with a web UI, task queue, schedules and Telegram remote control, running 24/7 on my laptop as a background service. It made finishing my other projects easier and faster.",
    approach:
      "Flask backend with SSE streaming and a React/Vite UI. A tool-using agent loop rotates across Groq, Gemini and OpenRouter models, with 5 selectable gears (presets). A safety policy classifies every tool call as LOW, MEDIUM, HIGH or DENY under SAFE, ASSISTED or AUTONOMOUS modes, with approval cards. A SQLite queue and scheduler handle tasks.",
    result:
      "v1 complete (finished around 11 Oct 2026).",
    signatureStat: { value: "3 providers", label: "5 gears · 3 autonomy modes" },
    accent: "#f59e0b",
    tech: [
      "Python",
      "Flask",
      "React",
      "Vite",
      "SQLite",
      "SSE",
      "Groq",
      "Google Gemini",
      "OpenRouter",
      "Tavily",
      "Telegram Bot API",
    ],
    features: [
      "Web UI with a task queue and schedules",
      "Telegram remote control, restricted to my own chat ID",
      "5 selectable gears (presets) across 3 model providers",
      "Approval cards for risky tool calls",
      "Sub-agent delegation: coder, researcher, tester, reviewer",
      "/paste applies code blocks to files with no model call",
      "Secrets redacted from logs",
    ],
    challenges:
      "Free-tier rate limits, solved by auto-rotating to the next model. The agent also got stuck repeating failing tool calls, so I added a loop guard that nudges it first, then stops and asks.",
    learnings:
      "An agent needs guardrails: a safety policy that classifies every tool call, and a loop guard that nudges the agent and then stops to ask when it keeps repeating a failing call. Free-tier rate limits were solved by rotating to the next model automatically. And scoping down to what my hardware could run is what got the project finished.",
    screenshots: [
      { src: "/screens/codinagent/1.png", caption: "The home page of the agent UI" },
      { src: "/screens/codinagent/2.png", caption: "The task queue and the schedules" },
      { src: "/screens/codinagent/3.png", caption: "A preview of gear 4, one of the 5 selectable gears" },
      { src: "/screens/codinagent/9.png", caption: "The agent at work in the gear 4 preview" },
      { src: "/screens/codinagent/8.png", caption: "The live fleet overview, with a meter of the tokens being used" },
      { src: "/screens/codinagent/6.jpeg", caption: "The agent being controlled from my phone over Telegram" },
    ],
    ladder: {
      modes: ["SAFE", "ASSISTED", "AUTONOMOUS"],
      note: "Every action is rated, and risky ones wait for approval. HIGH asks in every mode, even AUTONOMOUS, and DENY can't be approved from anywhere, including the phone. In SAFE mode only pure reads (reading files, listing folders, searching, read-only commands like git status) run on their own. If nobody answers an approval, it counts as no. The shell-command rating is heuristic, so this is a safety net, not a guarantee.",
      levels: [
        {
          level: "LOW",
          detail: "reads, normal source edits, allow-listed commands, web search",
          cells: ["mixed", "auto", "auto"],
        },
        {
          level: "MEDIUM",
          detail: "deleting files, editing config, git add/commit, draft emails, schedules",
          cells: ["ask", "ask", "auto"],
        },
        {
          level: "HIGH",
          detail: "unlisted shell commands, shell operators, fetching a URL",
          cells: ["ask", "ask", "ask"],
        },
        {
          level: "DENY",
          detail: "paths outside the project, secret files, destructive commands, malformed calls",
          cells: ["block", "block", "block"],
        },
      ],
    },
    links: { github: null },
    diagram: {
      type: "flow",
      nodes: [
        { label: "Web UI or Telegram", sub: "Telegram limited to my chat ID" },
        { label: "Flask backend", sub: "SSE streaming, SQLite queue + scheduler" },
        { label: "Agent loop", sub: "rotates Groq / Gemini / OpenRouter" },
        { label: "Safety policy", sub: "LOW / MEDIUM / HIGH / DENY" },
        { label: "Tool call" },
      ],
    },
  },
  {
    title: "AnnaDaan",
    slug: "annadaan",
    tagline: "A food donation app with food-safety rules, urgency scoring and demand forecasting",
    category: "Web",
    status: "in-progress",
    tier: "flagship",
    featured: true,
    date: "2026-11-05",
    dateLabel: "Ongoing",
    role: "Built the foundation and screens 1-5 (Splash, Login, Home, AddDonation, DonationDetail), Firebase auth, live Firestore donations and claims, Cloudinary photo upload, native Google Sign-In, the food-safety rules, urgency scoring and demand forecasting. 50/50 split with Mukta.",
    team: "Team of 2, with Mukta",
    problem:
      "A food donation app that connects donors and recipients. The base app was judged too basic, so an ML layer is being added to make it smarter about food safety and demand.",
    approach:
      "Started in Flutter, then rebuilt as a responsive React web app, with Capacitor wrapping it for mobile. Donations follow a 4-phase claim flow: Post, Request, Pickup, Delivered. A recipient's request can be cancelled while it's still pending. A rule-based food-safety layer uses FSSAI time and temperature figures plus some assumptions of our own, a weighted score ranks urgency, and donation-volume forecasting compares Random Forest, XGBoost and LSTM on simulated data. Planned, not built yet: a cooked-meal freshness CNN with Grad-CAM, gated by a 50-60 image pilot dataset.",
    result:
      "In progress. The app, safety rules, urgency scoring and forecasting are built; forecasting gets about 30% lower MAE than a naive baseline on simulated data, not real donations. The freshness CNN is still to be built.",
    signatureStat: { value: "4-phase", label: "claim flow" },
    accent: "#fb7185",
    tech: [
      "React",
      "Vite",
      "Tailwind",
      "shadcn/ui",
      "Capacitor",
      "Firebase Auth",
      "Firestore",
      "Cloudinary",
      "Leaflet + OpenStreetMap",
      "Python",
      "scikit-learn",
      "XGBoost",
      "PyTorch",
      "SHAP",
    ],
    features: [
      "Firebase auth with native Google Sign-In",
      "Live Firestore donations",
      "Cloudinary photo upload",
      "Screens: Splash, Login, Home, AddDonation, DonationDetail",
      "Rule-based food-safety checks with plain-language explanations",
      "Urgency score from need, time left and distance",
      "Forecast insights page, clearly labelled as simulated data",
      "Responsive web app, wrapped for mobile with Capacitor",
    ],
    challenges:
      "signInWithPopup breaks inside the Capacitor WebView, fixed by switching to @capgo/capacitor-social-login. GitHub also flagged a leaked Google API key, so I rotated it and moved it to .env.local.",
    learnings:
      "Web code can behave differently inside a Capacitor WebView: Google sign-in only worked after switching to a native plugin. A leaked API key flagged by GitHub taught me to rotate it and keep secrets in .env.local. The professor's feedback that the base app was too basic is why the ML layer was added.",
    links: { github: "https://github.com/Muktacore/annadaan-web" },
    diagram: {
      type: "flow",
      nodes: [
        { label: "1. Post", sub: "donor posts food, donation: available" },
        { label: "2. Request", sub: "recipient requests it, claim: Pending" },
        { label: "3. Pickup", sub: "donor accepts, then marks picked up, claim: RequestAccepted" },
        { label: "4. Delivered", sub: "claim: Claimed, leaves the available lists" },
      ],
    },
  },
  {
    title: "PitGuard",
    slug: "pitguard",
    tagline: "An underground mine safety dashboard with ML hazard detection",
    category: "Web",
    status: "completed",
    tier: "solid",
    featured: false,
    date: "2026-07-20",
    role: "Designed the MySQL schema by hand, wrote the rule-based risk logic, chose Isolation Forest, and came up with the drilling-animation login page. CRUD routes and styling were AI-assisted.",
    team: "Solo",
    problem:
      "A mine safety dashboard that tracks gas, air quality, temperature and humidity across zones and raises alerts when readings look dangerous. It runs on simulated sensor data.",
    approach:
      "I hand-designed the MySQL schema (zones, workers, sensor readings, alerts, users) and wrote rule-based risk logic. For ML hazard detection I chose Isolation Forest, an unsupervised method, because any labels would only come from my own thresholds. Built with Flask, Flask-SQLAlchemy and MySQL, with an HTML, Tailwind and vanilla JS front end.",
    result:
      "No measured result: the sensor data is simulated. Deployed on Render + Aiven.",
    signatureStat: { value: "Isolation Forest", label: "anomaly detection" },
    accent: "#38bdf8",
    tech: [
      "Flask",
      "Flask-SQLAlchemy",
      "MySQL",
      "Isolation Forest",
      "HTML",
      "Tailwind",
      "JavaScript",
      "Render",
      "Aiven",
    ],
    features: [
      "Dashboard for gas, air quality, temperature and humidity readings",
      "Alerts when readings look dangerous",
      "Rule-based risk logic plus Isolation Forest hazard detection",
      "Cinematic drilling-animation login page",
      "Schema covering zones, workers, sensor readings, alerts and users",
    ],
    challenges: "",
    learnings:
      "With simulated data, any labels would only come from my own thresholds, so an unsupervised model (Isolation Forest) was the honest choice over a supervised one. I designed the schema and the risk logic by hand, and let AI help with the routine CRUD routes and styling.",
    links: { github: "https://github.com/Katekar3/pitguard" },
    screenshots: [
      { src: "/screens/pitguard/1.png", caption: "The landing page" },
      { src: "/screens/pitguard/2.png", caption: "Live zone monitoring across three separate zones: A, B and C" },
      { src: "/screens/pitguard/3.png", caption: "Readings clear automatically once they return to normal thresholds" },
      { src: "/screens/pitguard/4.png", caption: "Worker management: add or delete workers, or edit a worker's status" },
      { src: "/screens/pitguard/6.png", caption: "Alert history shown as plots" },
    ],
    diagram: {
      type: "flow",
      nodes: [
        { label: "Simulated sensor data", sub: "gas, air quality, temperature, humidity" },
        { label: "Flask + MySQL", sub: "zones, workers, readings, alerts, users" },
        { label: "Risk detection", sub: "rule-based logic + Isolation Forest" },
        { label: "Alerts" },
        { label: "Dashboard" },
      ],
    },
  },
  {
    title: "SkillBridge (SIH26044)",
    slug: "skillbridge",
    tagline: "A skill-gap matching platform with an explainable Placement Readiness Score",
    category: "Web",
    status: "upcoming",
    tier: "upcoming",
    featured: false,
    date: "2026-09-01",
    dateLabel: "Sept 2026",
    role: "Team member. The Career Path Simulator is my signature feature.",
    team: "The Outliers, 6 people, Govt Polytechnic Mumbai",
    problem:
      "A Smart India Hackathon project: an academia-industry portal that matches students' skills against what industry needs.",
    approach:
      "Planned, not built: skill-gap matching, an explainable Placement Readiness Score, a Career Path Simulator, peer benchmarking and a separate academician role. Planned stack is React, Tailwind, Supabase, and FastAPI with sentence-transformers.",
    result:
      "Idea and solution submitted. No prototype and no repository yet.",
    signatureStat: { value: "Idea submitted", label: "Smart India Hackathon" },
    accent: "#c084fc",
    tech: ["React", "Tailwind", "Supabase", "FastAPI", "sentence-transformers"],
    features: [
      "Skill-gap matching (planned)",
      "Explainable Placement Readiness Score (planned)",
      "Career Path Simulator (planned)",
      "Peer benchmarking (planned)",
      "Separate academician role (planned)",
    ],
    challenges: "",
    learnings: "",
    links: { github: null },
  },
  {
    title: "Learning path",
    slug: "learning-path",
    tagline: "Three small ML projects that got me from first CNN to a fine-tuned transformer",
    category: "ML",
    status: "completed",
    tier: "foundation",
    featured: false,
    date: "2026-07-06",
    dateLabel: "6-7 Jul 2026",
    role: "Built all three classifiers and their Streamlit apps as learning projects.",
    team: "UNKNOWN",
    problem:
      "Learn the fundamentals of deep learning by building and deploying three small classifiers.",
    approach:
      "An MNIST digit classifier and a Fashion-MNIST classifier, then a DistilBERT sentiment model fine-tuned with HuggingFace. Each one has a Streamlit app.",
    result:
      "MNIST: 98.24% accuracy. Fashion-MNIST: 90.54% accuracy. DistilBERT sentiment: 88.4% accuracy.",
    signatureStat: { value: "98.24% / 90.54% / 88.4%", label: "MNIST / Fashion-MNIST / DistilBERT" },
    accent: "#2dd4bf",
    tech: ["Python", "PyTorch", "CNNs", "HuggingFace", "DistilBERT", "Streamlit"],
    features: [
      "MNIST digit classifier (6 Jul)",
      "Fashion-MNIST classifier (6 Jul)",
      "DistilBERT sentiment analysis (7 Jul)",
      "Streamlit app for each one",
    ],
    challenges: "",
    learnings:
      "Together they cover CNNs, DataLoaders, training loops, tokenization, the Trainer API and deployment.",
    screenshots: [
      { src: "/screens/ml-portfolio/2.png", caption: "MNIST app: a hand-drawn 9 on the drawing board is recognised" },
      { src: "/screens/ml-portfolio/3.png", caption: "MNIST app: a hand-drawn 0 is recognised" },
      { src: "/screens/ml-portfolio/5.png", caption: "Fashion-MNIST app: an uploaded T-shirt image gets a prediction" },
      { src: "/screens/ml-portfolio/7.png", caption: "Fashion-MNIST app: an uploaded image of a bag gets a prediction" },
      { src: "/screens/ml-portfolio/8.png", caption: "DistilBERT sentiment app: a positive movie review, with the sentiment predicted" },
      { src: "/screens/ml-portfolio/9.png", caption: "DistilBERT sentiment app: a second positive movie review, with the sentiment predicted" },
    ],
    links: {
      github: null,
      extra: [
        { label: "MNIST", url: "https://github.com/Katekar3/digit-recognizer" },
        { label: "Fashion-MNIST", url: "https://github.com/Katekar3/fashion-recognizer" },
        { label: "DistilBERT sentiment", url: "https://github.com/Katekar3/transformer-sentiment-analysis" },
      ],
    },
  },
  {
    title: "Road Damage Detection (YOLO11)",
    slug: "road-damage-detection",
    tagline: "A YOLO11 pothole and road-damage detector with measured scores and a dashcam video demo",
    category: "ML",
    status: "completed",
    tier: "flagship",
    featured: true,
    date: "2026-11-04",
    dateLabel: "Nov 2026",
    role: "Solo, end to end. Everything was trained and run on free Google Colab (T4).",
    team: "Solo",
    problem:
      "Build a baseline road-damage detector (mainly potholes) with honestly measured scores, plus a small decision layer on a dashcam video demo. The limits are stated on purpose: not field-tested on Indian roads, not real time, and no accuracy claim on video.",
    approach:
      "Trained a YOLO11n baseline, then YOLO11s, on the RDD2022 India data (4 classes: longitudinal, transverse and alligator cracks, and potholes). The India-only model barely worked on UK pothole photos (Kent dataset), so I fine-tuned on India + Kent. A confidence cutoff of 0.35 was chosen on validation, because a wrong box seemed worse than a missed pothole. The video demo adds ByteTrack tracking, an editable road-area filter, duplicate-ID merging and a transparent 0-100 severity score.",
    result:
      "YOLO11s on the India test set: mAP50 0.332 and pothole AP50 0.453. The default India + Kent model scores pothole AP50 0.413 on the India test and 0.218 on a held-out Kent test, up from 0.020 before fine-tuning. At the 0.35 cutoff about 4 in 10 potholes are found (recall 0.366 on India, 0.305 on Kent). Single runs, and the scores are slightly optimistic because the split comes from the Kaggle upload.",
    signatureStat: { value: "0.413", label: "pothole AP50, India test" },
    accent: "#818cf8",
    tech: ["Python", "YOLO11", "Ultralytics", "ByteTrack", "Google Colab", "folium"],
    features: [
      "Detects 4 road-damage classes: longitudinal, transverse and alligator cracks, and potholes",
      "Video demo with tracking, a road-area filter and duplicate-ID merging",
      "Transparent severity score from 0 to 100 (size 50, confidence 30, persistence 20; the scales are my own assumptions)",
      "Best-frame contact sheet and an approximate map (about 20-30 m) from the on-screen GPS overlay",
      "Public repo with 5 Colab notebooks, result CSVs and figures; weights in a GitHub Release",
    ],
    challenges:
      "A domain gap: the India-only model scored 0.020 pothole AP50 on UK photos. Early false alarms on a brick wall, kerbs and road markings had confidences of 0.41-0.62, above the cutoff, so I added a road-area filter instead of just raising the cutoff. Transverse cracks can't be judged (only 7 test boxes). The video is UK footage, with no confirmed pothole count or false-alarm rate, and one clear false alarm on a white road marking.",
    learnings:
      "Only claim what is built, a lesson carried over from the AnnaDaan demo. A road-area filter beats a higher cutoff when false alarms score high, and a test photo that was also in the training data makes a check unfair (leakage).",
    links: { github: "https://github.com/Katekar3/road-damage-yolo" },
    diagram: {
      type: "flow",
      nodes: [
        { label: "Dashcam video", sub: "UK footage" },
        { label: "YOLO11 + ByteTrack", sub: "every 2nd frame, min 3 hits" },
        { label: "Road-area filter", sub: "editable polygon, duplicate IDs merged" },
        { label: "Severity score", sub: "0-100, my own scales" },
        { label: "Contact sheet + map", sub: "approximate GPS" },
      ],
    },
  },
  // NEXT ENTRIES GO ABOVE THIS LINE
];
