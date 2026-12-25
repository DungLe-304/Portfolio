// Clickable objects in public/images/desk/desk-*.svg. `box` is [x, y, width, height] in the picture's own 1200 × 540 units.
export interface DeskSpot {
  name: string;
  detail: string;
  box: [number, number, number, number];
  // A section to jump to, or something the object does.
  target: { href: string } | { action: "theme" | "ask" };
}

export interface DeskQuestion {
  question: string;
  answer: string;
  href: string;
  linkLabel: string;
}

export const DESK_SIZE = { width: 1200, height: 540 };

export const deskSpots: DeskSpot[] = [
  { name: "Solar roof: RoofWatt", detail: "Which Houston roofs pay back solar fastest", box: [20, 34, 325, 262], target: { href: "#roofwatt" } },
  { name: "Laptop: supermarket sales", detail: "A pipeline with Airflow, dbt and PostgreSQL", box: [186, 346, 164, 104], target: { href: "#walmart-sales" } },
  { name: "Left screen: sepsis models", detail: "40,336 patients, two hospital systems", box: [384, 164, 210, 124], target: { href: "#research" } },
  { name: "Right screen: SAT study", detail: "47 colleges and an 18.5-point gap", box: [606, 164, 210, 124], target: { href: "#sat-graduation" } },
  { name: "Headphones: my internship", detail: "46 calls transcribed by hand", box: [536, 326, 128, 70], target: { href: "#experience" } },
  { name: "Round light", detail: "Switches between day and night", box: [560, 36, 80, 80], target: { action: "theme" } },
  { name: "Assistant orb", detail: "Quick questions, short answers", box: [768, 387, 76, 90], target: { action: "ask" } },
  { name: "Books: my skills", detail: "Statistics, machine learning, SQL", box: [886, 54, 135, 98], target: { href: "#skills" } },
  { name: "Trophy", detail: "3rd place, TruHacks x Boeing 2026", box: [1052, 90, 76, 62], target: { href: "#honors" } },
  { name: "Robots: Coding Agent Teamwork", detail: "AI agents passing notes in one repo", box: [885, 368, 255, 110], target: { href: "#coding-agent-teamwork" } },
];

// Prepared answers for the orb. Every fact is also in resume.ts.
export const deskQuestions: DeskQuestion[] = [
  {
    question: "What are you looking for?",
    answer: "A health data research position for Summer 2027. Data analyst, data science and data engineering internships are welcome too, and I am open to relocation.",
    href: "#contact",
    linkLabel: "Get in touch",
  },
  {
    question: "Which project should I see first?",
    answer: "The sepsis study. It uses records of 40,336 intensive-care patients to test whether a model trained at one hospital still works at another.",
    href: "#research",
    linkLabel: "Go to the study",
  },
  {
    question: "Have you worked with messy real data?",
    answer: "Yes. At VinSmart Future I transcribed 46 calls by hand and sorted 4,583 speech-to-text errors by type.",
    href: "#experience",
    linkLabel: "Go to experience",
  },
  {
    question: "Do you build things, too?",
    answer: "Yes. I co-built the RoofWatt AI agent at HackPrinceton, and I maintain Coding Agent Teamwork, an open-source toolkit with 150+ tests run by CI.",
    href: "#projects",
    linkLabel: "Go to projects",
  },
];
