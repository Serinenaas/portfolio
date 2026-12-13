import { useState, useEffect, useRef } from "react";

/* ============================================================
   SERINE NAAS — PORTFOLIO
   Edit the DATA section below to update content.
   Put your photo at  public/serine.jpg
   Put hackathon photos in public/hackathons/ and list them in `photos`
   ============================================================ */
const PHOTO_SRC = "/serine.jpg";

/* ----------------------------- DATA ----------------------------- */
const ROLES = [
  "AI Engineer",
  "Software Engineer",
  "Data Scientist",
  "NLP Engineer",
  "RAG Systems",
  "Machine Learning",
  "Full-Stack Developer",
  "UI/UX Designer",
];

const LINKS = {
  github: "https://github.com/Serinenaas",
  behance: "https://behance.net/serinenaas",
  linkedin:
    "https://www.linkedin.com/in/serine-naas-497a23340?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app",
  email: "serinenaas@gmail.com",
  emailSchool: "serine.naas@ensia.edu.dz",
};

// demo: null shows a dimmed "Demo · Soon" button. Replace github links with each repo's URL.
// featured: true → shown large at the top. `summary` is the short card text;
// `overview`, `steps` and `tags` appear in the pop-up when a card is clicked.
// demo: "https://..." shows a Live Demo button; null hides it in the pop-up.
const PROJECTS = [
  {
    featured: true,
    title: "Let's Invest",
    subtitle: "Multi-Agent AI Incubation System",
    type: "Multi-Agent AI",
    glyph: "MAS",
    summary:
      "Specialized AI agents work together to analyze startup applications and help incubators make better decisions.",
    overview:
      "An AI-powered multi-agent platform that supports startup incubators by automating the analysis of startup applications and project documentation, then giving intelligent recommendations to guide their decisions.",
    steps: [
      "A startup submits its application and project documents.",
      "Specialized AI agents each analyze a different side of the project.",
      "RAG retrieves the relevant information from the submitted documents.",
      "The agents combine their findings into recommendations for the incubator.",
    ],
    tags: ["Python", "Multi-Agent Systems", "LLMs", "RAG", "NLP", "Document Processing"],
    github: "https://github.com/Serinenaas/let-s-invest",
    demo: null,
  },
  {
    featured: true,
    title: "Multilingual Plagiarism Detection",
    subtitle: "AI-Powered Semantic Similarity",
    type: "NLP · AR / EN / FR",
    glyph: "SIM",
    summary:
      "Detects plagiarism by meaning, not exact words, across Arabic, English and French documents.",
    overview:
      "An NLP system that detects semantic similarity and potential plagiarism between documents in Arabic, English and French. Unlike tools that rely on exact text matching, it finds similarity in meaning, even across languages, and compares documents in domains such as medicine, AI and economics.",
    steps: [
      "Documents are uploaded in Arabic, English or French.",
      "Each text is turned into multilingual embeddings with a fine-tuned LaBSE model.",
      "Semantic and lexical similarity scores compare the documents, across languages too.",
      "Similar documents are clustered and flagged as potential plagiarism.",
    ],
    tags: ["Python", "NLP", "LaBSE", "Multilingual Embeddings", "Fine-Tuning", "Cosine Similarity", "Lexical Similarity", "Clustering", "Machine Learning", "Supabase"],
    github: LINKS.github,
    demo: null,
  },
  {
    featured: true,
    title: "AI Log Analyzer",
    subtitle: "Intelligent Security Monitoring",
    type: "AI · Cybersecurity",
    glyph: "LOG",
    summary:
      "Collects security events, filters the noise, and uses AI to turn logs into clear security reports and alerts.",
    overview:
      "An intelligent security monitoring system that combines cybersecurity tools with AI and workflow automation. It turns raw security events into understandable reports, with a focus on auditing AI-related logs, and delivers insights through a dashboard and automated Telegram notifications.",
    steps: [
      "Wazuh collects security events from monitored systems.",
      "Logs are normalized and filtered, then indexed in the ELK Stack / OpenSearch.",
      "n8n workflows send relevant events to an LLM for analysis.",
      "The AI writes a clear security report, shown on a dashboard and sent to Telegram.",
    ],
    tags: ["Wazuh", "n8n", "ELK Stack", "OpenSearch", "Python", "LLMs", "Telegram"],
    github: LINKS.github,
    demo: null,
  },
  {
    featured: true,
    title: "AI-Powered Automated Newsroom",
    subtitle: "Multilingual News Clustering",
    type: "NLP · AR / EN / FR",
    glyph: "NEWS",
    summary:
      "Groups news articles about the same event from different sources, whether they're in Arabic, French or English.",
    overview:
      "A multilingual news platform that automatically organizes related articles from different sources and languages. Using semantic similarity, it identifies articles about the same event and groups them, so readers discover related coverage whatever language it was written in.",
    steps: [
      "Articles are collected from multiple news sources.",
      "Each article is turned into a multilingual LaBSE embedding.",
      "Cosine similarity finds articles that discuss the same event.",
      "Matching articles are clustered into one story across languages.",
    ],
    tags: ["Python", "NLP", "LaBSE", "Multilingual Embeddings", "Semantic Similarity", "Cosine Similarity", "Clustering", "Supabase"],
    github: LINKS.github,
    demo: null,
  },
  {
    title: "Tokenized Reward & Credential System",
    subtitle: "Blockchain Student Rewards",
    type: "Blockchain · Full-Stack",
    glyph: "TKN",
    summary:
      "Rewards students with on-chain points and badges for events, with QR-verifiable credentials and a rewards store.",
    overview:
      "A university platform that rewards students for taking part in hackathons, workshops and events. Students earn on-chain points and badges, receive credentials anyone can verify with a QR code, and redeem points in a rewards store.",
    steps: [
      "Organizers award points and badges for event participation.",
      "Points and credential hashes are recorded by a Solidity smart contract.",
      "Anyone can verify a credential through its QR code.",
      "Students redeem points in the rewards store from their dashboard.",
    ],
    tags: ["Solidity", "Hardhat", "Ethers.js", "Node.js", "PostgreSQL", "React"],
    github: "https://github.com/Serinenaas/Tokenized-Reward-credential-system",
    demo: null,
  },
  {
    title: "MediGo",
    subtitle: "Medicine Reminder App",
    type: "Mobile App",
    glyph: "Rx",
    summary: "A mobile app for medicine reminders and medicine search, all in one place.",
    overview:
      "A mobile app that helps people take their medicine on time and find information about it: schedule doses, get reminders, and search medicines and their details.",
    steps: [
      "Users add their medicines and dose schedule.",
      "The app sends a reminder when each dose is due.",
      "Users can search any medicine and view its details.",
    ],
    tags: ["Flutter", "Dart", "Supabase", "Notifications"],
    github: LINKS.github,
    demo: null,
  },
];

const EXPERIENCES = [
  {
    kind: "Internship",
    title: "AI Intern",
    org: "CETIC",
    text: "Hands-on AI internship building and evaluating machine learning models on real-world data.",
  },
  {
    kind: "Internship",
    title: "Data Science Intern",
    org: "Expert",
    text: "Data science internship covering data cleaning, exploratory analysis and predictive modeling.",
  },
  {
    kind: "ML Model",
    title: "IntelliCanteen",
    org: "Machine Learning",
    text: "Machine learning model for smarter canteen management, using data to anticipate demand and reduce waste.",
  },
  {
    kind: "ML Model",
    title: "Library Recommendation System",
    org: "Recommender Systems",
    text: "Recommendation engine suggesting relevant books to readers based on their history and similar users.",
  },
  {
    kind: "Data Science",
    title: "Data Analysis for Energical",
    org: "Data Science",
    text: "End-to-end data science analysis for Energical, turning energy data into actionable insights.",
  },
  {
    kind: "Time Series",
    title: "Time Series Forecasting",
    org: "Forecasting",
    text: "Solved multiple time series problems: trend and seasonality analysis and forecasting models.",
  },
  {
    kind: "Competitions",
    title: "Kaggle Challenges",
    org: "Kaggle",
    text: "Regularly solving Kaggle challenges to sharpen feature engineering, modeling and evaluation skills.",
  },
];

// Photos live in public/hackathons/. Each photo is a path, or { src, pos } where pos
// is a CSS object-position ("50% 30%") to keep the face in frame.
// Clicking a card opens a panel with `about`, `challenge` and `solution`.
const HACKATHONS = [
  {
    name: "Datascience Club × Energical",
    result: "2nd Place",
    highlight: true,
    win: true,
    kind: "Datathon",
    photos: [{ src: "/hackathons/datascience-club.jpg", pos: "68% 30%" }],
    about:
      "A data science competition organized by the Data Science Club in partnership with Energical, where teams worked on the company's real business data.",
    challenge:
      "Make sense of Energical's product sales dataset: uncover what drives sales, spot trends and seasonality, and anticipate future demand.",
    solution: [
      "An interactive dashboard for exploring sales by product and over time.",
      "A data analysis notebook covering cleaning, exploratory analysis and key business insights.",
      "Time series forecasting models to predict future product sales.",
    ],
    tags: ["Data Analysis", "Dashboard", "Time Series", "Forecasting", "Python"],
  },
  {
    name: "Eunoia",
    result: "Winner",
    highlight: true,
    win: true,
    kind: "Ideathon",
    photos: [],
    about: "An ideathon where teams competed with innovative ideas. Our team won the competition.",
  },
  {
    name: "DjazAI Hackathon",
    result: "Participant",
    kind: "Startup Hackathon",
    photos: [{ src: "/hackathons/djazairai.jpg", pos: "50% 28%" }],
    about:
      "A hackathon by DjazairIA, the Algerian AI community, held in Algiers alongside the African Startup Conference, focused on AI for impact and entrepreneurship.",
    challenge:
      "Teams were paired with real startups. Ours was Sihati, an Algerian e-health startup, and the task was to strengthen its product and business case.",
    solution: [
      "Met Sihati's entrepreneurs to understand their product, users and goals.",
      "Spent 3 days working on the business side: value proposition, target market and business model.",
      "Pitched the project to the jury at the end of the hackathon.",
    ],
    tags: ["Entrepreneurship", "Business Model", "Pitching", "HealthTech"],
  },
  {
    name: "NCS Hack",
    result: "Participant",
    kind: "Hackathon",
    photos: [{ src: "/hackathons/ncs-hack.jpg", pos: "35% 40%" }],
    about:
      "A three-day hackathon run by the NCS Club where multidisciplinary teams of developers, designers and data scientists build a digital solution to a real problem using AI.",
    challenge:
      "Startup incubators handle many projects with limited staff, making it hard to evaluate startups and guide investment decisions quickly and consistently.",
    solution: [
      "Built Let's Invest, a multi-agent system for incubators.",
      "Specialized LLM agents collaborate to evaluate startups, analyze markets and support investment decisions.",
    ],
    tags: ["Multi-Agent", "LLMs", "Incubators", "TypeScript"],
    link: { label: "View Let's Invest on GitHub", href: "https://github.com/Serinenaas/let-s-invest" },
  },
  {
    name: "Forsa Tech",
    result: "Participant",
    kind: "Hackathon · Algérie Télécom",
    photos: [{ src: "/hackathons/forsa-tech.jpg", pos: "50% 30%" }],
    about:
      "Algérie Télécom's FORSA hackathon, held at ENSIA in Sidi Abdellah in December 2025 under the theme \"From Idea to Impact\", with mentoring from AI and ICT experts.",
    challenge:
      "Three challenges: two Kaggle NLP competitions on sentiment analysis of Algérie Télécom customer comments, ranked by accuracy, and an ideathon to improve Algérie Télécom services on the energy side.",
    solution: [
      "Built NLP models to classify the sentiment of customer comments and competed on the Kaggle leaderboard in both challenges.",
      "Proposed ideas in the ideathon to optimize and enhance Algérie Télécom's energy-related products and services.",
    ],
    tags: ["NLP", "Sentiment Analysis", "Kaggle", "Ideathon"],
  },
];

const SKILLS = [
  { glyph: "</>", name: "Programming", items: ["Python", "JavaScript", "PHP", "Dart", "SQL"] },
  { glyph: "DL", name: "Deep Learning & NLP", items: ["Neural Networks", "Transformers", "Text Processing"] },
  { glyph: "LLM", name: "Multi-Agent Systems & LLMs", items: ["Agents", "RAG", "Prompt Engineering"] },
  { glyph: "WEB", name: "Web & Mobile Development", items: ["HTML", "CSS", "React", "Django", "Flask", "Flutter"] },
  { glyph: "TS", name: "Data Analysis & Time Series", items: ["Pandas", "Forecasting", "EDA"] },
  { glyph: "BI", name: "Power BI & Data Visualization", items: ["Power BI", "Dashboards", "Storytelling"] },
  { glyph: "DB", name: "Databases", items: ["MySQL", "PostgreSQL", "Supabase"] },
  { glyph: "n8n", name: "Automation", items: ["n8n", "Workflows", "Integrations"] },
  { glyph: "UX", name: "UI/UX Design & Prototyping", items: ["Figma", "Wireframes", "Prototypes"] },
  { glyph: "GIT", name: "Git & GitHub", items: ["Version Control", "Collaboration"] },
  { glyph: "PM", name: "Project Management & Teamwork", items: ["Agile", "Leadership", "Communication"] },
];

/* ----------------------------- ICONS ----------------------------- */
const Icon = {
  github: (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.53-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.42-2.7 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z"/></svg>
  ),
  linkedin: (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z"/></svg>
  ),
  behance: (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8.2 11.3c.9-.4 1.5-1.2 1.5-2.4C9.7 6.6 8 6 6 6H0v12h6.2c2.3 0 4.4-1.1 4.4-3.7 0-1.6-.8-2.7-2.4-3ZM2.7 8h2.6c1 0 1.9.3 1.9 1.4 0 1.1-.7 1.5-1.7 1.5H2.7V8Zm2.9 7.9H2.7v-3.3h3c1.2 0 2 .5 2 1.7 0 1.3-.9 1.6-2.1 1.6ZM18.2 8.8c-3 0-5 2.2-5 5.1 0 3 1.9 5.1 5 5.1 2.3 0 3.8-1 4.6-3.3h-2.4c-.3.8-1.2 1.3-2.1 1.3-1.6 0-2.5-.9-2.5-2.5h7.2c.2-3.2-1.6-5.7-4.8-5.7Zm-2.4 4.1c.1-1.3.9-2.1 2.3-2.1 1.3 0 2 .8 2.1 2.1h-4.4ZM15.4 6.8h5.6v1.4h-5.6V6.8Z"/></svg>
  ),
  mail: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><rect x="2.5" y="4.5" width="19" height="15" rx="2"/><path d="m3 6 9 7 9-7"/></svg>
  ),
  school: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M2 9 12 4l10 5-10 5L2 9Z"/><path d="M6 11v5c0 1.5 2.7 3 6 3s6-1.5 6-3v-5"/></svg>
  ),
  arrow: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg>
  ),
  camera: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg>
  ),
  trophy: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M8 4h8v5a4 4 0 0 1-8 0V4ZM8 6H4v1a4 4 0 0 0 4 4M16 6h4v1a4 4 0 0 1-4 4M12 13v4M8 20h8"/></svg>
  ),
};

/* ------------------- SPIDER-WEB BACKGROUND ------------------- */
function SpiderWebBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf;
    let t = 0;
    let w = 0;
    let h = 0;
    let nodes = [];

    const init = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = w < 700 ? 34 : 62;
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        pulse: Math.random() * Math.PI * 2,
      }));
    };
    init();
    window.addEventListener("resize", init);

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      t += 0.005;

      const grad = ctx.createRadialGradient(w * 0.5, h * 0.3, 0, w * 0.5, h * 0.5, w * 0.8);
      grad.addColorStop(0, "rgba(80,0,120,0.18)");
      grad.addColorStop(0.5, "rgba(40,0,80,0.10)");
      grad.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      for (const n of nodes) {
        n.x += n.vx;
        n.y += n.vy;
        n.pulse += 0.02;
        if (n.x < 0 || n.x > w) n.vx *= -1;
        if (n.y < 0 || n.y > h) n.vy *= -1;
      }

      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 180) {
            const alpha = (1 - dist / 180) * 0.35;
            const glow = Math.sin(nodes[i].pulse) * 0.15 + 0.15;
            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.strokeStyle = `rgba(180,80,255,${alpha + glow * (1 - dist / 180)})`;
            ctx.lineWidth = 0.6;
            ctx.stroke();
          }
        }
      }

      for (const n of nodes) {
        const p = Math.sin(n.pulse) * 0.5 + 0.5;
        const r = 2 + p * 2;
        const g = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, r * 4);
        g.addColorStop(0, `rgba(220,100,255,${0.6 + p * 0.3})`);
        g.addColorStop(1, "rgba(150,0,255,0)");
        ctx.beginPath();
        ctx.arc(n.x, n.y, r * 4, 0, Math.PI * 2);
        ctx.fillStyle = g;
        ctx.fill();
      }

      for (let i = 0; i < 3; i++) {
        const y = ((t * 40 + i * 300) % (h + 200)) - 100;
        const lg = ctx.createLinearGradient(0, y, w, y);
        lg.addColorStop(0, "rgba(180,0,255,0)");
        lg.addColorStop(0.5, "rgba(200,60,255,0.09)");
        lg.addColorStop(1, "rgba(180,0,255,0)");
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.strokeStyle = lg;
        ctx.lineWidth = 1.5;
        ctx.stroke();
      }

      if (!reduced) raf = requestAnimationFrame(draw);
    };

    const onVis = () => {
      cancelAnimationFrame(raf);
      if (!document.hidden) draw();
    };
    document.addEventListener("visibilitychange", onVis);
    draw();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", init);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  return <canvas ref={canvasRef} className="web-canvas" aria-hidden="true" />;
}

/* ------------------------- HELPERS ------------------------- */
function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.12 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

function TypedRole() {
  const [i, setI] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = ROLES[i];
    let delay = deleting ? 40 : 85;
    if (!deleting && text === word) delay = 1500;
    if (deleting && text === "") delay = 250;

    const id = setTimeout(() => {
      if (!deleting && text === word) setDeleting(true);
      else if (deleting && text === "") {
        setDeleting(false);
        setI((i + 1) % ROLES.length);
      } else setText(deleting ? word.slice(0, text.length - 1) : word.slice(0, text.length + 1));
    }, delay);
    return () => clearTimeout(id);
  }, [text, deleting, i]);

  return (
    <p className="typed" aria-label={ROLES.join(", ")}>
      <span className="typed-prefix">&gt;</span> {text}
      <span className="caret" />
    </p>
  );
}

function SectionHead({ label, title, accent }) {
  return (
    <div className="reveal">
      <p className="section-label">{label}</p>
      <h2 className="section-title">
        {title} <span>{accent}</span>
      </h2>
      <div className="section-divider" />
    </div>
  );
}

/* --------------------- HACKATHON MODAL --------------------- */
// Locks page scroll, focuses the close button, closes on Esc, restores focus.
function useModal(onClose) {
  const closeRef = useRef(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;
  useEffect(() => {
    const prevFocus = document.activeElement;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e) => e.key === "Escape" && onCloseRef.current();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
      prevFocus?.focus?.();
    };
  }, []);
  return closeRef;
}

function clickable(open) {
  return {
    role: "button",
    tabIndex: 0,
    "aria-haspopup": "dialog",
    onClick: open,
    onKeyDown: (e) => {
      if (e.target !== e.currentTarget) return;
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        open();
      }
    },
  };
}

/* ---------------------- PROJECT CARD ---------------------- */
function ProjectCard({ p, i, featured, onOpen }) {
  const shown = p.tags.slice(0, featured ? 5 : 4);
  const extra = p.tags.length - shown.length;
  const stop = (e) => e.stopPropagation();
  return (
    <article className={`project-card reveal ${featured ? "is-featured" : ""}`} style={{ transitionDelay: `${i * 60}ms` }}
      aria-label={`${p.title}: view details`} {...clickable(onOpen)}>
      <div className="project-visual">
        <span className="project-glyph">{p.glyph}</span>
        <span className="project-type">{p.type}</span>
        {featured && <span className="project-star">Featured</span>}
      </div>
      <div className="project-body">
        <h3 className="project-title">{p.title}</h3>
        {p.subtitle && <p className="project-sub">{p.subtitle}</p>}
        <p className="project-desc">{p.summary}</p>
        <div className="tags">
          {shown.map((t) => <span key={t} className="tag">{t}</span>)}
          {extra > 0 && <span className="tag tag-more">+{extra}</span>}
        </div>
        <div className="project-links">
          <a href={p.github} target="_blank" rel="noreferrer" className="proj-link" onClick={stop}>
            {Icon.github} Source
          </a>
          {p.demo ? (
            <a href={p.demo} target="_blank" rel="noreferrer" className="proj-link demo-link" onClick={stop}>
              {Icon.arrow} Live Demo
            </a>
          ) : (
            <span className="proj-link demo-link is-soon" aria-disabled="true" title="Demo coming soon">
              {Icon.arrow} Demo · Soon
            </span>
          )}
          <span className="card-more">Details {Icon.arrow}</span>
        </div>
      </div>
    </article>
  );
}

/* ---------------------- PROJECT MODAL ---------------------- */
function ProjectModal({ p, onClose }) {
  const closeRef = useModal(onClose);
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal modal-project" role="dialog" aria-modal="true" aria-labelledby="proj-modal-title"
        onClick={(e) => e.stopPropagation()}>
        <button ref={closeRef} className="modal-close" onClick={onClose} aria-label="Close">×</button>
        <div className="pm-banner">
          <span className="project-glyph">{p.glyph}</span>
          <span className="project-type">{p.type}</span>
        </div>
        <div className="modal-body">
          {p.subtitle && <p className="pm-subtitle">{p.subtitle}</p>}
          <h3 id="proj-modal-title" className="modal-title">{p.title}</h3>
          <p className="modal-about">{p.overview}</p>
          {p.steps?.length > 0 && (
            <div className="modal-block">
              <h4>How It Works</h4>
              <ol className="pm-steps">
                {p.steps.map((s, i) => (
                  <li key={s}><span>{i + 1}</span>{s}</li>
                ))}
              </ol>
            </div>
          )}
          <h4 className="pm-label">Technologies</h4>
          <div className="tags pm-tags">
            {p.tags.map((t) => <span key={t} className="tag">{t}</span>)}
          </div>
          <div className="project-links">
            {p.github && (
              <a href={p.github} target="_blank" rel="noreferrer" className="proj-link">{Icon.github} GitHub</a>
            )}
            {p.demo && (
              <a href={p.demo} target="_blank" rel="noreferrer" className="proj-link demo-link">{Icon.arrow} Live Demo</a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/* --------------------- HACKATHON MODAL --------------------- */
function HackModal({ h, onClose }) {
  const closeRef = useModal(onClose);
  const photo = h.photos[0] && (typeof h.photos[0] === "string" ? { src: h.photos[0] } : h.photos[0]);

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className={`modal ${h.highlight ? "is-winner" : ""} ${photo ? "" : "no-photo"}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="hack-modal-title"
        onClick={(e) => e.stopPropagation()}
      >
        <button ref={closeRef} className="modal-close" onClick={onClose} aria-label="Close">
          ×
        </button>
        {photo && (
          <div className="modal-photo">
            <img src={photo.src} alt={`Serine at ${h.name}`} style={photo.pos ? { objectPosition: photo.pos } : undefined} />
          </div>
        )}
        <div className="modal-body">
          <div className="modal-meta">
            <span className={`hack-result ${h.highlight ? "gold" : ""}`}>
              {h.highlight && Icon.trophy}
              {h.result}
            </span>
            {h.kind && <span className="modal-kind">{h.kind}</span>}
          </div>
          <h3 id="hack-modal-title" className="modal-title">{h.name}</h3>
          {h.about && <p className="modal-about">{h.about}</p>}

          {h.challenge && (
            <div className="modal-block">
              <h4>The Challenge</h4>
              <p>{h.challenge}</p>
            </div>
          )}
          {h.solution?.length > 0 && (
            <div className="modal-block">
              <h4>Our Team's Solution</h4>
              <ul>
                {h.solution.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </div>
          )}
          {h.tags && (
            <div className="tags">
              {h.tags.map((t) => (
                <span key={t} className="tag">{t}</span>
              ))}
            </div>
          )}
          {h.link && (
            <a href={h.link.href} target="_blank" rel="noreferrer" className="proj-link">
              {Icon.github} {h.link.label}
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

/* --------------------------- NAV --------------------------- */
function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = ["About", "Projects", "Experience", "Hackathons", "Skills", "Contact"];

  return (
    <nav className={`nav ${scrolled ? "nav-scrolled" : ""}`}>
      <a href="#hero" className="nav-logo">
        <span className="logo-bracket">&lt;</span>SN<span className="logo-bracket">/&gt;</span>
      </a>
      <div className={`nav-links ${open ? "nav-open" : ""}`}>
        {links.map((l) => (
          <a key={l} href={`#${l.toLowerCase()}`} onClick={() => setOpen(false)} className="nav-link">
            {l}
          </a>
        ))}
      </div>
      <button className={`nav-burger ${open ? "is-open" : ""}`} onClick={() => setOpen(!open)} aria-label="Menu">
        <span />
        <span />
        <span />
      </button>
    </nav>
  );
}

/* --------------------------- APP --------------------------- */
export default function App() {
  useReveal();
  const [form, setForm] = useState({ name: "", email: "", msg: "" });
  const [openHack, setOpenHack] = useState(null);
  const [openProject, setOpenProject] = useState(null);

  const send = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio contact from ${form.name}`);
    const body = encodeURIComponent(`${form.msg}\n\n— ${form.name} (${form.email})`);
    window.location.href = `mailto:${LINKS.email}?subject=${subject}&body=${body}`;
  };

  return (
    <>
      <div className="bg-base" />
      <SpiderWebBackground />
      <Nav />

      <main>
        {/* ======================= HERO ======================= */}
        <section id="hero" className="hero">
          <div className="avatar-wrap">
            <div className="avatar-ring" />
            <div className="avatar-ring ring-2" />
            <img src={PHOTO_SRC} alt="Serine Naas" className="avatar" width="220" height="220" />
            <span className="avatar-status">
              <i /> Open to opportunities
            </span>
          </div>

          <p className="hero-eyebrow">Hi, I'm</p>
          <h1 className="hero-name">Serine Naas</h1>
          <TypedRole />

          <ul className="role-chips">
            {ROLES.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>

          <p className="hero-desc">
            Fourth-year AI student at ENSIA, building intelligent systems, from LLM agents and RAG pipelines to
            data-driven products with clean, human-centered interfaces.
          </p>

          <div className="hero-btns">
            <a href="#projects" className="neon-btn btn-primary">View Projects</a>
            <a href="#contact" className="neon-btn btn-secondary">Contact Me</a>
          </div>

          <div className="hero-socials">
            <a href={LINKS.github} target="_blank" rel="noreferrer" aria-label="GitHub">{Icon.github}</a>
            <a href={LINKS.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">{Icon.linkedin}</a>
            <a href={LINKS.behance} target="_blank" rel="noreferrer" aria-label="Behance">{Icon.behance}</a>
            <a href={`mailto:${LINKS.email}`} aria-label="Email">{Icon.mail}</a>
          </div>
        </section>

        {/* ======================= ABOUT ======================= */}
        <section id="about" className="section">
          <SectionHead label="About" title="Who" accent="I Am" />
          <div className="about-grid">
            <div className="about-text reveal">
              <p>
                I am <strong>Serine Naas</strong>, a fourth-year <strong>Artificial Intelligence</strong> student at the{" "}
                <strong>National Higher School of Artificial Intelligence (ENSIA)</strong>. Passionate about AI and Data
                Science, I have gained hands-on experience through internships, technical projects, and hackathons,
                developing models and data-driven solutions.
              </p>
              <p>
                My work spans <strong>NLP and LLMs</strong>, <strong>RAG systems</strong> and{" "}
                <strong>multi-agent architectures</strong>, alongside classic machine learning, time series forecasting
                and data visualization. I also enjoy the other side of the screen: designing interfaces in Figma and
                shipping them as full-stack web and mobile apps.
              </p>
              <p>
                I am eager to apply my skills and contribute to innovative AI projects in a professional environment,
                where models don't just score well but solve real problems for real people.
              </p>
              <div className="about-focus">
                {["LLMs & RAG", "Multi-Agent Systems", "NLP", "Data Science", "Full-Stack", "UI/UX"].map((f) => (
                  <span key={f}>{f}</span>
                ))}
              </div>
            </div>
            <div className="about-stats reveal">
              {[
                { num: "4th", label: "Year AI @ ENSIA" },
                { num: "2", label: "Internships" },
                { num: String(HACKATHONS.length), label: "Hackathons & Competitions" },
                { num: String(HACKATHONS.filter((h) => h.win).length), label: "Competitions Won" },
              ].map((s) => (
                <div key={s.label} className="stat-box">
                  <div className="stat-num">{s.num}</div>
                  <div className="stat-label">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ======================= PROJECTS ======================= */}
        <section id="projects" className="section">
          <SectionHead label="Projects" title="Things I've" accent="Built" />
          <div className="projects-grid is-featured">
            {PROJECTS.filter((p) => p.featured).map((p, i) => (
              <ProjectCard key={p.title} p={p} i={i} featured onOpen={() => setOpenProject(p)} />
            ))}
          </div>
          <h3 className="more-title reveal">More Projects</h3>
          <div className="projects-grid">
            {PROJECTS.filter((p) => !p.featured).map((p, i) => (
              <ProjectCard key={p.title} p={p} i={i} onOpen={() => setOpenProject(p)} />
            ))}
          </div>
        </section>

        {/* ======================= EXPERIENCE ======================= */}
        <section id="experience" className="section">
          <SectionHead label="Experience" title="Work &" accent="Experience" />
          <ol className="timeline">
            {EXPERIENCES.map((e) => (
              <li key={e.title} className="tl-item reveal">
                <span className="tl-dot" />
                <div className="tl-card">
                  <span className={`tl-kind ${e.kind === "Internship" ? "is-intern" : ""}`}>{e.kind}</span>
                  <h3>{e.title}</h3>
                  <p className="tl-org">{e.org}</p>
                  <p className="tl-text">{e.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* ======================= HACKATHONS ======================= */}
        <section id="hackathons" className="section">
          <SectionHead label="Hackathons" title="Hackathons &" accent="Competitions" />
          <div className="hack-summary reveal">
            <div><strong>{HACKATHONS.length}</strong><span>Hackathons & competitions</span></div>
            <div className="is-gold">
              <strong>{HACKATHONS.filter((h) => h.win).length}</strong>
              <span>Won · {HACKATHONS.filter((h) => h.win).map((h) => h.kind).join(" & ")}</span>
            </div>
            <div><strong>{HACKATHONS.filter((h) => !h.win).length}</strong><span>More competitions</span></div>
          </div>
          <div className="hack-grid">
            {HACKATHONS.map((h) => (
              <article
                key={h.name}
                className={`hack-card reveal ${h.highlight ? "is-winner" : ""}`}
                role="button"
                tabIndex={0}
                aria-haspopup="dialog"
                aria-label={`${h.name}: view details`}
                onClick={() => setOpenHack(h)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setOpenHack(h);
                  }
                }}
              >
                <div className="hack-gallery">
                  {h.photos.length ? (
                    h.photos.slice(0, 3).map((ph, i) => {
                      const { src, pos } = typeof ph === "string" ? { src: ph } : ph;
                      return (
                        <img key={src} src={src} alt={`Serine at ${h.name}${i ? ` (${i + 1})` : ""}`}
                          loading="lazy" style={pos ? { objectPosition: pos } : undefined} />
                      );
                    })
                  ) : (
                    <div className="hack-placeholder">
                      {Icon.camera}
                      <span>Photos coming soon</span>
                    </div>
                  )}
                </div>
                <div className="hack-body">
                  <span className={`hack-result ${h.highlight ? "gold" : ""}`}>
                    {h.highlight && Icon.trophy}
                    {h.result}
                  </span>
                  <h3>{h.name}</h3>
                  <span className="hack-more">View details {Icon.arrow}</span>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* ======================= SKILLS ======================= */}
        <section id="skills" className="section">
          <SectionHead label="Skills" title="My" accent="Toolkit" />
          <div className="skills-grid">
            {SKILLS.map((s) => (
              <div key={s.name} className="skill-card reveal">
                <div className="skill-icon">{s.glyph}</div>
                <h3 className="skill-name">{s.name}</h3>
                <div className="skill-items">
                  {s.items.map((i) => (
                    <span key={i}>{i}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ======================= CONTACT ======================= */}
        <section id="contact" className="section">
          <SectionHead label="Contact" title="Get In" accent="Touch" />
          <div className="contact-grid">
            <div className="contact-info reveal">
              <h3>Let's build something intelligent together.</h3>
              <p>Open to internships, collaborations and AI projects. My inbox is always open.</p>
              <div className="contact-links">
                <a href={`mailto:${LINKS.email}`} className="contact-link">{Icon.mail}<span>{LINKS.email}</span></a>
                <a href={`mailto:${LINKS.emailSchool}`} className="contact-link">{Icon.school}<span>{LINKS.emailSchool}</span></a>
                <a href={LINKS.linkedin} target="_blank" rel="noreferrer" className="contact-link">{Icon.linkedin}<span>LinkedIn · Serine Naas</span></a>
                <a href={LINKS.github} target="_blank" rel="noreferrer" className="contact-link">{Icon.github}<span>github.com/Serinenaas</span></a>
                <a href={LINKS.behance} target="_blank" rel="noreferrer" className="contact-link">{Icon.behance}<span>behance.net/serinenaas</span></a>
              </div>
            </div>

            <form className="contact-form reveal" onSubmit={send}>
              <label className="form-group">
                <span className="form-label">Name</span>
                <input className="form-input" required placeholder="Your name" value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })} />
              </label>
              <label className="form-group">
                <span className="form-label">Email</span>
                <input className="form-input" type="email" required placeholder="you@email.com" value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })} />
              </label>
              <label className="form-group">
                <span className="form-label">Message</span>
                <textarea className="form-input form-textarea" required placeholder="Tell me about your project..."
                  value={form.msg} onChange={(e) => setForm({ ...form, msg: e.target.value })} />
              </label>
              <button type="submit" className="neon-btn btn-primary">Send Message</button>
            </form>
          </div>
        </section>
      </main>

      {openHack && <HackModal h={openHack} onClose={() => setOpenHack(null)} />}
      {openProject && <ProjectModal p={openProject} onClose={() => setOpenProject(null)} />}

      <footer className="footer">
        <p>Designed & built by <span>Serine Naas</span> · © {new Date().getFullYear()}</p>
      </footer>
    </>
  );
}
