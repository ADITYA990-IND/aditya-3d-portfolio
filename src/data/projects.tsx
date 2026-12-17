import { ReactNode } from "react";

// Renders a brand SVG from /public as a monochrome glyph that inherits the
// surrounding text color (the skill dock styles every icon via currentColor),
// so full-color marks like Mistral flatten to match the rest of the set.
const MaskIcon = ({ src, title }: { src: string; title?: string }) => (
  <span
    role="img"
    aria-label={title}
    className="block bg-current"
    style={{
      width: "1em",
      height: "1em",
      WebkitMaskImage: `url(${src})`,
      maskImage: `url(${src})`,
      WebkitMaskRepeat: "no-repeat",
      maskRepeat: "no-repeat",
      WebkitMaskPosition: "center",
      maskPosition: "center",
      WebkitMaskSize: "contain",
      maskSize: "contain",
    }}
  />
);

export type Skill = {
  title: string;
  bg: string;
  fg: string;
  icon: ReactNode;
};
const brand = (title: string, file: string): Skill => ({
  title,
  bg: "black",
  fg: "white",
  icon: <MaskIcon src={`/assets/logos/${file}`} title={title} />,
});
const text = (title: string, mark: string): Skill => ({
  title,
  bg: "black",
  fg: "white",
  icon: <span className="text-xs font-bold">{mark}</span>,
});

export type Project = {
  id: string;
  category: string;
  title: string;
  src: string;
  screenshots: string[];
  skills: { frontend: Skill[]; backend: Skill[] };
  content: React.ReactNode | any;
  github?: string;
  live: string;
};
type Info = {
  title: string;
  category: string;
  icon: string;
  colors: [string, string];
  overview: string;
  flow: string[];
  highlights: string[];
  tech: string;
  live?: string;
  github?: string;
};

const list: Info[] = [
  {
    title: "3D Portfolio",
    category: "Portfolio website",
    icon: "🌐",
    colors: ["#1e3a8a", "#0891b2"],
    overview: "An interactive personal portfolio that presents my skills, experience and projects through a 3D web experience.",
    flow: ["Visitor", "3D keyboard", "Skills & work"],
    highlights: ["Interactive 3D visuals", "Skills, experience and projects in one place", "Personal brand showcase"],
    tech: "Three.js, React, JavaScript",
    github: "https://github.com/ADITYA990-IND/aditya-3d-portfolio",
  },
  {
    title: "Portfolio Genie AI",
    category: "LLM fine-tuning",
    icon: "🧞",
    colors: ["#4c1d95", "#be185d"],
    overview: "A local LLM Supervised Fine-Tuning (SFT) pipeline that pairs the model with hybrid deterministic guardrails and a premium dashboard.",
    flow: ["Training data", "SFT with TRL", "Guardrails", "Dashboard"],
    highlights: ["Supervised fine-tuning run locally", "Hybrid deterministic guardrails", "Premium dashboard interface"],
    tech: "Python, Transformers, TRL, Streamlit",
  },
  {
    title: "EcoSort AI",
    category: "Waste sorting",
    icon: "♻️",
    colors: ["#064e3b", "#65a30d"],
    overview: "An autonomous waste sorting gateway with a telemetry dashboard for monitoring the system in real time.",
    flow: ["Sorting gateway", "Telemetry", "Dashboard", "Alerts"],
    highlights: ["Live threshold alerts", "Cluster hardware diagnostics", "Central telemetry dashboard"],
    tech: "React (TS), EmailJS, Tailwind CSS",
  },
  {
    title: "Guard IQ",
    category: "Road safety",
    icon: "🛡️",
    colors: ["#1e40af", "#4338ca"],
    overview: "An AI-powered smart driving assistant that brings ADAS features to real-time road safety.",
    flow: ["Driving data", "Gemini AI", "Safety insights"],
    highlights: ["Advanced ADAS features", "Real-time road safety analytics", "Secure user data with Firebase"],
    tech: "React, Gemini AI, Firebase",
  },
  {
    title: "Arogya Mitra AI",
    category: "Healthcare",
    icon: "🩺",
    colors: ["#134e4a", "#0284c7"],
    overview: "A smart healthcare assistant that makes medical information more accessible with AI.",
    flow: ["User symptoms", "NLP analysis", "Medical insights"],
    highlights: ["Real-time symptom analysis", "Multilingual, regional language support", "Responsive interface"],
    tech: "Python, Streamlit, AI",
  },
  {
    title: "Quick Rescue",
    category: "Emergency response",
    icon: "🚑",
    colors: ["#991b1b", "#ea580c"],
    overview: "A full-stack platform for managing emergency response and rescue operations.",
    flow: ["Emergency", "Coordination", "Rescue"],
    highlights: ["Emergency response management", "Rescue management in one platform", "Full-stack application"],
    tech: "Full Stack",
  },
  {
    title: "ChronoTrack",
    category: "Chrome extension",
    icon: "⏱️",
    colors: ["#7c2d12", "#ca8a04"],
    overview: "A Chrome extension that tracks time as you work and turns it into productivity insights.",
    flow: ["Browsing", "Time tracking", "Analytics"],
    highlights: ["Real-time time tracking", "Detailed productivity analytics", "Runs inside Chrome"],
    tech: "JavaScript, HTML, CSS, Chrome API",
  },
  {
    title: "SyncDoc",
    category: "Collaboration",
    icon: "📄",
    colors: ["#312e81", "#2563eb"],
    overview: "A real-time collaborative document editor where multiple users can write together.",
    flow: ["User edits", "WebSockets", "Everyone synced"],
    highlights: ["Seamless multi-user editing", "Real-time synchronisation", "React and Node.js architecture"],
    tech: "React, Node.js, WebSockets",
  },
  {
    title: "Talkive",
    category: "Chat application",
    icon: "💬",
    colors: ["#701a75", "#7c3aed"],
    overview: "A real-time chat application built for instant conversations with a dynamic interface.",
    flow: ["Sender", "Socket.io server", "Receiver"],
    highlights: ["Instant messaging", "Dynamic user interface", "Event-driven communication"],
    tech: "Node.js, Express, Socket.io",
  },
  {
    title: "API Gateway Hub",
    category: "Backend system",
    icon: "⚙️",
    colors: ["#1f2937", "#475569"],
    overview: "A backend integration system that unifies data fetching and routing across APIs.",
    flow: ["Client request", "Gateway routing", "APIs"],
    highlights: ["Unified data fetching", "Centralised request routing", "REST-based integration"],
    tech: "Node.js, Express, REST APIs",
  },
  {
    title: "Music Player",
    category: "Web app",
    icon: "🎵",
    colors: ["#831843", "#e11d48"],
    overview: "An interactive music player with a modern interface, built with core web technologies.",
    flow: ["Pick a track", "Controls", "Playback"],
    highlights: ["Interactive playback experience", "Modern user interface", "Built with vanilla web technologies"],
    tech: "HTML, CSS, JavaScript",
  },
  {
    title: "Build A Calculator",
    category: "Web app",
    icon: "🧮",
    colors: ["#0c4a6e", "#0d9488"],
    overview: "A responsive calculator with a clean, easy-to-use design.",
    flow: ["Input", "Calculate", "Result"],
    highlights: ["Responsive layout", "Clean visual design", "Built with vanilla web technologies"],
    tech: "HTML, CSS, JavaScript",
  },
  {
    title: "Twitter Sentiment Analysis",
    category: "Machine learning",
    icon: "📊",
    colors: ["#0c4a6e", "#4f46e5"],
    overview: "A machine learning system that predicts the sentiment of social media posts.",
    flow: ["Tweets", "Preprocessing", "ML model", "Sentiment"],
    highlights: ["Tokenization and vectorization", "Sentiment classification", "Optimised preprocessing pipeline"],
    tech: "Python, ML",
  },
  {
    title: "Spam Email Classifier",
    category: "NLP",
    icon: "📧",
    colors: ["#78350f", "#b91c1c"],
    overview: "An AI/ML model that separates spam from legitimate email using natural language processing.",
    flow: ["Email", "NLP features", "Classifier", "Spam or not"],
    highlights: ["Spam and malicious email detection", "Trained on structured datasets", "Focus on fewer false positives"],
    tech: "Python, NLP",
  },
  {
    title: "Poshan Mitra AI",
    category: "Child nutrition",
    icon: "🥗",
    colors: ["#14532d", "#0f766e"],
    overview: "An AI-powered child nutrition system for early detection of children at risk of malnutrition (SAM/MAM).",
    flow: ["Child data", "Gemini AI", "Risk detection"],
    highlights: ["Early at-risk identification", "SAM and MAM focus", "Child nutrition support"],
    tech: "React, TypeScript, Tailwind CSS, Firebase, Google Gemini API",
  },
];

const logos: Record<string, string> = {
  React: "react-mono.svg",
  "React (TS)": "react-mono.svg",
  Python: "python-mono.svg",
  Firebase: "firebase-mono.svg",
};

const cover = ({ title, category, icon, colors }: Info) => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${colors[0]}"/><stop offset="1" stop-color="${colors[1]}"/></linearGradient></defs><rect width="1200" height="800" fill="url(#g)"/><circle cx="1050" cy="120" r="260" fill="#fff" opacity=".08"/><circle cx="120" cy="720" r="200" fill="#fff" opacity=".06"/><g text-anchor="middle" font-family="sans-serif" fill="#fff"><text x="600" y="300" font-size="160">${icon}</text><text x="600" y="460" font-size="68" font-weight="700">${title}</text><text x="600" y="540" font-size="36" opacity=".8">${category}</text></g></svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
};

const Heading = ({ children }: { children: ReactNode }) => (
  <h4 className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-3">
    {children}
  </h4>
);

const Details = ({ info }: { info: Info }) => (
  <div className="space-y-8 text-left">
    <section>
      <Heading>Overview</Heading>
      <p className="text-base leading-relaxed">{info.overview}</p>
    </section>

    <section>
      <Heading>How it works</Heading>
      <div className="flex flex-wrap items-center gap-2">
        {info.flow.map((step, i) => (
          <div key={step} className="flex items-center gap-2">
            {i > 0 && <span className="text-muted-foreground">→</span>}
            <span
              className="rounded-lg px-3 py-2 text-sm font-medium text-white"
              style={{ background: `linear-gradient(135deg, ${info.colors.join(", ")})` }}
            >
              {step}
            </span>
          </div>
        ))}
      </div>
    </section>

    <section>
      <Heading>Key highlights</Heading>
      <ul className="grid gap-3 sm:grid-cols-3">
        {info.highlights.map((point) => (
          <li key={point} className="rounded-xl border border-border bg-card p-4 text-sm">
            <span className="mb-2 block text-emerald-500">✔</span>
            {point}
          </li>
        ))}
      </ul>
    </section>
  </div>
);

const projects: Project[] = list.map((info) => ({
  id: info.title,
  title: info.title,
  category: info.category,
  src: cover(info),
  screenshots: [],
  skills: {
    frontend: info.tech
      .split(", ")
      .map((t) => (logos[t] ? brand(t, logos[t]) : text(t, t.slice(0, 2)))),
    backend: [],
  },
  live: info.live ?? "#",
  github: info.github,
  content: <Details info={info} />,
}));

export default projects;
