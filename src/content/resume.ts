export interface ContentLink {
  label: string;
  href: string;
  download?: string;
}

export interface Role {
  title: string;
  org: string;
  period: string;
  bullets: string[];
  // Shown first when present; the bullets then sit behind a toggle.
  summary?: string;
  stats?: { value: string; label: string }[];
}

export interface ContentImage {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface ChartBar {
  label: string;
  value: number;
}

export interface BarChartData {
  title: string;
  summary: string;
  bars: ChartBar[];
  note: string;
}

export type ProjectType = "AI agents" | "Data engineering" | "Statistics";

export interface Project {
  slug: string;
  title: string;
  type: ProjectType;
  context?: string;
  date: string;
  problem: string;
  // Drawn data picture for the card, one file per theme.
  cover: { light: string; dark: string; alt: string };
  approach: string;
  results: string[];
  stack: string[];
  links: ContentLink[];
  image?: ContentImage;
  chart?: BarChartData;
}

export interface Estimate {
  value: number;
  low: number;
  high: number;
}

// Point estimates with confidence intervals on one shared axis. Each row holds one estimate per series.
export interface IntervalChartData {
  title: string;
  summary: string;
  min: number;
  max: number;
  ticks: number[];
  series: [string, string];
  rows: { label: string; detail: string; estimates: [Estimate, Estimate] }[];
  note: string;
}

// Patient-level outcomes in percent. Each pair holds one value per model, in the order of `models`.
export interface Outcomes {
  models: [string, string];
  caughtLabel: string;
  alertedLabel: string;
  hospitals: { name: string; caught: [number, number]; alerted: [number, number]; takeaway: string }[];
  note: string;
}

export interface ResearchProject {
  slug: string;
  title: string;
  context: string;
  date: string;
  question: string;
  data: string;
  chart: IntervalChartData;
  outcomes: Outcomes;
  findings: string[];
  approach: string[];
  limits: string[];
  methods: string[];
  stack: string[];
  links: ContentLink[];
}

export interface SkillGroup {
  name: string;
  items: string[];
}

export interface Honor {
  title: string;
  issuer: string;
  date: string;
  detail?: string;
  links: ContentLink[];
  image?: ContentImage;
  imageLabel?: string;
}

export interface Resume {
  name: string;
  alias: string;
  tagline: string;
  intro: string;
  location: string;
  summary: string;
  nav: ContentLink[];
  sections: ContentLink[];
  resumeLink: ContentLink;
  actions: ContentLink[];
  research: ResearchProject;
  experience: Role[];
  projects: Project[];
  skills: SkillGroup[];
  leadership: Role[];
  honors: Honor[];
  education: { school: string; degree: string; gpa: string; period: string; location: string };
  contactNote: string;
  contact: ContentLink[];
  siteUrl: string;
}

const healthcareResumeLink: ContentLink = {
  label: "Research Resume",
  href: "/documents/DungLe_Resume_HealthcareResearch.pdf",
  download: "DungLe_Resume_HealthcareResearch.pdf",
};

const generalResumeLink: ContentLink = {
  label: "General Resume",
  href: "/documents/DungLe_Resume.pdf",
  download: "DungLe_Resume.pdf",
};

export const resume: Resume = {
  name: "Dung C. Le",
  alias: "Tony Le",
  tagline: "Essentially, all models are wrong. I look for the useful ones.",
  intro:
    "I'm a Data Science junior at Truman State University and a former data analyst intern at Vingroup. I test whether health data models still hold up at a new hospital. For Summer 2027, I'm looking for a research position or a data internship.",
  location: "Kirksville, MO · Open to relocation",
  summary:
    "Data Science student at Truman State University seeking a Summer 2027 research position in statistics and machine learning for health data.",
  nav: [
    { label: "Experience", href: "#experience" },
    { label: "Research", href: "#research" },
    { label: "Projects", href: "#projects" },
    { label: "Skills", href: "#skills" },
    { label: "Contact", href: "#contact" },
  ],
  // Every section anchor, in page order, for the command menu.
  sections: [
    { label: "Experience", href: "#experience" },
    { label: "Research", href: "#research" },
    { label: "Projects", href: "#projects" },
    { label: "Leadership", href: "#leadership" },
    { label: "Education", href: "#education" },
    { label: "Skills", href: "#skills" },
    { label: "Honors & Certifications", href: "#honors" },
    { label: "Contact", href: "#contact" },
  ],
  resumeLink: healthcareResumeLink,
  actions: [
    healthcareResumeLink,
    generalResumeLink,
    { label: "GitHub", href: "https://github.com/DungLe-304" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/dung-le430" },
    { label: "Email", href: "mailto:lechidung204@gmail.com" },
  ],
  // Figures come from results/summary/summary_results.csv in the project repo.
  research: {
    slug: "sepsis",
    title: "Sepsis Early-Warning Models Across Two Hospitals",
    context: "Independent project",
    date: "December 2026",
    question: "Does a model that predicts sepsis at one hospital still work at another?",
    data: "Hourly records of 40,336 intensive-care patients from two US hospital systems (PhysioNet 2019).",
    chart: {
      title: "How well each model ranks sepsis risk (AUROC)",
      summary:
        "AUROC with 95% confidence intervals. Hospital A patients: model trained at the other hospital 0.744, on both hospitals 0.813, at the same hospital 0.820. Hospital B patients: 0.751, 0.838, 0.846.",
      min: 0.7,
      max: 0.9,
      ticks: [0.7, 0.75, 0.8, 0.85, 0.9],
      series: ["Hospital A patients", "Hospital B patients"],
      rows: [
        {
          label: "Imported",
          detail: "trained at the other hospital",
          estimates: [
            { value: 0.744, low: 0.724, high: 0.764 },
            { value: 0.751, low: 0.721, high: 0.778 },
          ],
        },
        {
          label: "Combined",
          detail: "trained on both hospitals",
          estimates: [
            { value: 0.813, low: 0.795, high: 0.832 },
            { value: 0.838, low: 0.813, high: 0.861 },
          ],
        },
        {
          label: "Local",
          detail: "trained at the same hospital",
          estimates: [
            { value: 0.82, low: 0.801, high: 0.838 },
            { value: 0.846, low: 0.823, high: 0.868 },
          ],
        },
      ],
      note: "0.5 is chance and 1.0 is perfect. The axis starts at 0.70. Lines show 95% confidence intervals.",
    },
    outcomes: {
      models: ["Trained at the other hospital", "Trained on both hospitals"],
      caughtLabel: "of patients with sepsis are caught",
      alertedLabel: "of patients without sepsis get a false alert",
      hospitals: [
        {
          name: "Hospital B",
          caught: [58.3, 82.0],
          alerted: [25.0, 26.5],
          takeaway: "At Hospital B, training on both hospitals catches more septic patients.",
        },
        {
          name: "Hospital A",
          caught: [89.1, 88.5],
          alerted: [71.4, 47.9],
          takeaway: "At Hospital A, training on both hospitals raises far fewer false alerts.",
        },
      ],
      note: "Each dot is one patient in 100, rounded.",
    },
    findings: [
      "A model from the other hospital scored 0.08–0.10 lower in AUROC than one trained locally.",
      "Training on both hospitals' data recovered about 92% of the gap, but needed labeled records from about 16,000 patients at the new hospital.",
      "A new alert threshold from 1,000 labeled patients did not help.",
    ],
    approach: [
      "Split data by patient and kept each hospital's test patients out of all training and tuning.",
      "Wrote down metrics and hypotheses before each scoring run.",
      "Compared LightGBM with logistic regression and simple clinical rules.",
    ],
    limits: [
      "Two hospitals only, so the results may not carry over to a third.",
      "Past records only. Nobody used these alerts in patient care.",
      "The fixes were designed after the first test results and need confirmation on new data.",
    ],
    methods: [
      "External validation",
      "Calibration",
      "Bootstrap CIs",
      "Cross-validation",
      "Missing-data handling",
      "Logistic regression",
      "Classification",
    ],
    stack: ["Python", "LightGBM", "scikit-learn", "SHAP"],
    links: [
      { label: "Project summary", href: "https://dungle-304.github.io/sepsis-external-validation/" },
      { label: "Code", href: "https://github.com/DungLe-304/sepsis-external-validation" },
    ],
  },
  experience: [
    {
      title: "Data Analyst Intern, AI/Callbot Team",
      org: "VinSmart Future (Vingroup)",
      period: "May 2026 – August 2026",
      summary: "I measured how well speech-to-text models understood real calls, and why they failed.",
      stats: [
        { value: "46", label: "calls transcribed by hand to trace wrong-language transcripts" },
        { value: "0.32 vs. 0.65", label: "word error rate, Gipformer against Gemini, on 35 clean calls" },
        { value: "4,583", label: "word errors sorted by type across 54 calls" },
      ],
      bullets: [
        "Traced Gemini's wrong-language transcripts mainly to running mode (100% of calls online vs. 52% offline) by transcribing 46 calls by hand and labeling each for noise.",
        "Found that Gipformer's word error rate was about half of Gemini's (0.32 vs. 0.65) by scoring both on 35 clean calls.",
        "Attributed ~16% of 4,583 word errors to inconsistent spelling of filler words by sorting the errors in 54 calls by type; reported results in an HTML dashboard and Power BI.",
        "Measured a higher average word error rate for customers than for agents (4.1% vs. 1.8%) across 27 calls by building a Pyannote pipeline that separates and scores each speaker.",
        "Explored 3,500 labeled audio/transcript pairs (74% usable) as groundwork for a planned classifier to screen training data.",
        "Worked with Azure Blob Storage in the team's data workflows: downloaded call recordings and data, read and analyzed them in Python, and uploaded the results back.",
      ],
    },
    {
      title: "AI Engineering Fellow (Part-time, Remote)",
      org: "CodePath x Anthropic",
      period: "May 2026 – August 2026",
      bullets: [
        "Selected for a competitive 10-week program built with Anthropic engineers; extended open-source repositories with LLM-assisted development in hands-on labs.",
      ],
    },
    {
      title: "CS 180 (Java I) Grader / Teaching Assistant",
      org: "Truman State University",
      period: "August 2026 – Present",
      bullets: [
        "Grade Java assignments against instructor rubrics for correctness, control flow, and OOP design; support students during weekly lab hours and flag recurring issues to the instructor.",
      ],
    },
    {
      title: "Mathematics Tutor",
      org: "Truman State University",
      period: "September 2025 – Present",
      bullets: [
        "Tutored 40+ students across Precalculus, Calculus I, and Calculus II through 1:1 and small-group sessions, with 32 students achieving an A grade across all three courses.",
        "Created practice sets and recap sheets spanning limits, integration techniques, and series convergence.",
      ],
    },
  ],
  projects: [
    {
      slug: "roofwatt",
      title: "RoofWatt: AI Solar Lead Finder",
      type: "AI agents",
      cover: {
        light: "/images/projects/roofwatt-card-light.svg",
        dark: "/images/projects/roofwatt-card-dark.svg",
        alt: "185 Houston office buildings screened, 171 ranked by solar payback, 10 best shown.",
      },
      context: "HackPrinceton",
      date: "November 2026",
      problem: "Which Houston office roofs would pay back solar fastest?",
      approach:
        "Co-built an AI agent (LangChain deepagents, Gemini) that screens office buildings using CoStar property data and Vexcel aerial imagery, ranks rooftops by solar payback, and drafts proposals to building owners. Built the team's data layer, roof-area and financial models (NREL PVWatts energy output, savings, payback, CO₂ avoided), and a Streamlit/pydeck map.",
      results: [
        "Analyzed 185 buildings. The top 10 represent ~7.3 MW of solar, ~$886K in estimated annual savings, and ~3,400 t of CO₂ avoided per year.",
      ],
      stack: ["LangChain deepagents", "Gemini", "NREL PVWatts", "Streamlit", "pydeck"],
      links: [
        { label: "GitHub", href: "https://github.com/DungLe-304/roofwatt" },
        { label: "Live demo", href: "https://roofwatt.streamlit.app" },
      ],
      image: {
        src: "/images/projects/roofwatt-overview.png",
        alt: "RoofWatt overview: discover rooftops on a map, compare energy, savings, payback, and emissions, then draft an owner proposal.",
        width: 1568,
        height: 1003,
      },
    },
    {
      slug: "coding-agent-teamwork",
      title: "Coding Agent Teamwork: Open-Source Multi-Agent Toolkit",
      type: "AI agents",
      cover: {
        light: "/images/projects/agents-card-light.svg",
        dark: "/images/projects/agents-card-dark.svg",
        alt: "Claude Code, OpenAI Codex and Antigravity connected to one Git repo that holds rules, handoff notes and reviews.",
      },
      context: "Creator & Maintainer",
      date: "December 2026",
      problem: "How can AI coding agents from different companies work on the same project?",
      approach:
        "Built a zero-dependency Bash and Markdown toolkit that lets Claude Code, OpenAI Codex and Google Antigravity hand off sessions, work in parallel in separate git worktrees, use helper agents, and review each other's changes in one repository. Each handoff lists what was verified and what still needs a check.",
      results: [
        "Shipped 15+ open-source releases (MIT License), with 150+ automated tests run by CI on Linux, macOS and Windows.",
        "Tested all nine main-agent and helper pairings of the three tools; each followed the rules in one run on a small repo.",
      ],
      stack: ["Bash", "Git", "GitHub Actions", "Markdown"],
      links: [
        { label: "GitHub", href: "https://github.com/DungLe-304/coding-agent-teamwork" },
        { label: "View diagram", href: "/images/projects/coding-agent-teamwork-overview-v2.png" },
      ],
      image: {
        src: "/images/projects/coding-agent-teamwork-overview-v2.png",
        alt: "Overview of coding-agent-teamwork: Claude Code, OpenAI Codex and Google Antigravity hand off work through files in one git repository, work in parallel in separate worktrees, use helper agents that report back, review each other's changes, and list what is verified and what is not.",
        width: 2560,
        height: 2524,
      },
    },
    {
      slug: "walmart-sales",
      title: "Supermarket Sales Analytics Dashboard",
      type: "Data engineering",
      cover: {
        light: "/images/projects/supermarket-card-light.svg",
        dark: "/images/projects/supermarket-card-dark.svg",
        alt: "Bar chart of revenue by hour of day for 1,000 sales. The 7 pm hour is highest at $39.7K.",
      },
      date: "March 2026",
      problem: "Which branches, products and hours bring a supermarket chain its sales?",
      approach:
        "Extended a public SQL tutorial on 1,000 transactions from a 3-branch supermarket chain into a Dockerized pipeline: Airflow loads the data into PostgreSQL, dbt models and tests it (22 tests), and the results feed an interactive dashboard with 5 KPI cards and 7 Chart.js visualizations.",
      results: [
        "Naypyitaw (Branch C) led revenue at $110,568, and Food & Beverages was the top product line at $56,145.",
        "Afternoon hours drove peak sales, with 454 transactions and ~$148K in revenue.",
      ],
      stack: ["dbt", "Airflow", "Docker", "PostgreSQL", "SQL", "JavaScript", "Chart.js", "HTML", "CSS"],
      links: [
        { label: "GitHub", href: "https://github.com/DungLe-304/supermarket-sales-analytics" },
        { label: "Live dashboard", href: "https://dungle-304.github.io/supermarket-sales-analytics/walmart_dashboard.html" },
      ],
      image: {
        src: "/images/projects/walmart-analytics.png",
        alt: "Supermarket sales dashboard with KPI cards and charts for revenue by branch and product line, day of week, payment method, and time of day.",
        width: 1468,
        height: 1051,
      },
    },
    {
      slug: "sat-graduation",
      title: "SAT & Graduation Rate Analysis",
      type: "Statistics",
      cover: {
        light: "/images/projects/sat-card-light.svg",
        dark: "/images/projects/sat-card-dark.svg",
        alt: "Scatter plot of graduation rate against SAT score for 47 colleges, with one fitted line for private and a lower one for public colleges.",
      },
      date: "December 2025",
      problem: "Do public and private colleges with the same SAT scores graduate the same share of students?",
      approach:
        "Engineered an end-to-end Python analytics pipeline (pandas, SciPy, Statsmodels) on 47 U.S. colleges: data cleaning, SQL seed script, 7 analytical queries, regression diagnostics, Plotly charts, and a predict_grad_rate() function. Compared 20 public and 27 private institutions using Pearson correlation, OLS regression, and ANCOVA-style interaction modeling.",
      results: [
        "Graduation rates were 18.5 points lower at public than at private colleges with the same SAT (95% CI 10.3–26.8, p < 0.001).",
        "No single school drove the gap: it stayed at 17.1–20.7 points in leave-one-out refits and a rerun without 9 schools with imputed scores.",
        "The SAT-graduation link did not differ significantly between public and private colleges (interaction p = 0.175).",
      ],
      stack: ["Python", "SQL", "pandas", "SciPy", "Statsmodels", "Plotly"],
      links: [{ label: "GitHub", href: "https://github.com/DungLe-304/graduation-rates-sat-analysis" }],
      image: {
        src: "/images/projects/sat-scatter-with-fits.png",
        alt: "Scatter plot of graduation rate against SAT score for public and private colleges, with a fitted line for each sector and Truman State marked.",
        width: 750,
        height: 500,
      },
      chart: {
        title: "SAT-graduation correlation (r)",
        summary:
          "Correlation between SAT and graduation rate: public colleges r equals 0.701, private colleges r equals 0.572. The SAT by sector interaction is not statistically significant, p equals 0.175.",
        bars: [
          { label: "Public", value: 0.701 },
          { label: "Private", value: 0.572 },
        ],
        note: "SAT × sector interaction not statistically significant (p=0.175)",
      },
    },
  ],
  skills: [
    {
      name: "Model evaluation",
      items: [
        "External validation",
        "Calibration",
        "Bootstrap CIs",
        "Cross-validation",
        "Missing-data handling",
        "Model diagnostics",
      ],
    },
    { name: "Statistics & modeling", items: ["EDA", "Hypothesis testing", "OLS", "Logistic regression", "Classification"] },
    {
      name: "Data & ML libraries",
      items: ["pandas", "NumPy", "scikit-learn", "LightGBM", "SHAP", "SciPy", "Statsmodels"],
    },
    { name: "Data engineering", items: ["ETL", "Airflow", "dbt", "Docker", "Azure Blob Storage", "CI/CD"] },
    {
      name: "Languages & tools",
      items: [
        "Python", "R", "SQL", "Java", "JavaScript", "HTML", "CSS",
        "Jupyter", "Git", "GitHub", "Tableau", "Power BI", "Excel", "REST APIs",
      ],
    },
  ],
  leadership: [
    {
      title: "Chair of Finance",
      org: "Community of College Entrepreneurs (CCE)",
      period: "November 2026 – Present",
      bullets: ["Manage the chapter budget, track event income and expenses, and prepare funding requests and financial reports."],
    },
    {
      title: "Vice President / Risk Manager",
      org: "American Statistical Association (ASA), Truman Student Chapter",
      period: "May 2026 – Present",
      bullets: [
        "Co-lead a 40+ member student chapter, organizing weekly study nights and hands-on workshops on data cleaning (R tidyverse, Python pandas) and statistical modeling; also serve as the chapter's Risk Manager.",
      ],
    },
  ],
  honors: [
    {
      title: "3rd Place, TruHacks x Boeing 2026",
      issuer: "Hackathon Business Category",
      date: "March 2026",
      detail: "Built SyncShift, an AI-driven smart scheduling app for campus workers.",
      links: [
        { label: "SyncShift on GitHub", href: "https://github.com/DungLe-304/TruHacks2026-Business" },
        { label: "Pitch deck", href: "/documents/syncshift-pitch-deck.pdf" },
      ],
      imageLabel: "View photo",
      image: {
        src: "/images/awards/truhacks-2026.jpg",
        alt: "Dung Le standing in front of a projector screen that reads Third Place, Sync Shift.",
        width: 3024,
        height: 4032,
      },
    },
    {
      title: "President's List",
      issuer: "Truman State University",
      date: "Spring 2025",
      detail: "Recognized for a 4.0 grade point average for the semester.",
      links: [],
      imageLabel: "View letter",
      image: {
        src: "/images/awards/presidents-list.png",
        alt: "Truman State University email announcing inclusion on the President's List for a 4.0 grade point average in the 2025 spring semester.",
        width: 1212,
        height: 1650,
      },
    },
    {
      title: "Anthropic Claude Code in Action Certification",
      issuer: "Anthropic",
      date: "March 2026",
      links: [{ label: "Verify certificate", href: "https://verify.skilljar.com/c/zraqd9ioaqor" }],
      imageLabel: "View certificate",
      image: {
        src: "/images/certifications/claude-code-in-action.jpg",
        alt: "Anthropic certificate of completion for Claude Code in Action, issued to Dung Le.",
        width: 800,
        height: 618,
      },
    },
    {
      title: "AI Engineering Fellow",
      issuer: "CodePath x Anthropic",
      date: "May 2026",
      detail: "Program admission for CodePath's Applied AI Engineering course.",
      links: [],
      imageLabel: "View admission",
      image: {
        src: "/images/certifications/codepath-applied-ai-engineering.jpg",
        alt: "CodePath admission graphic reading: Officially admitted. I'm an Emerging Engineer! Applied AI Engineering.",
        width: 800,
        height: 800,
      },
    },
  ],
  education: {
    school: "Truman State University",
    degree: "B.S. in Data Science, Minor in Mathematics",
    gpa: "3.79 / 4.0",
    period: "Expected May 2028",
    location: "Kirksville, MO",
  },
  contactNote: "For Summer 2027, I'm looking for a health data research position, or a data analyst, data science or data engineering internship.",
  contact: [
    { label: "Email", href: "mailto:lechidung204@gmail.com" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/dung-le430" },
    { label: "GitHub", href: "https://github.com/DungLe-304" },
  ],
  siteUrl: "https://dungleportfolio.vercel.app",
};
