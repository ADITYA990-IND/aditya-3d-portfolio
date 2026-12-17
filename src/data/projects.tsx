import { TypographyP } from "@/components/ui/typography";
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
// [title, category, description, tech stack]
const list = [
  ["3D Portfolio", "Portfolio website",
    "Interactive 3D personal portfolio website",
    "Three.js, React, JavaScript"],
  ["Portfolio Genie AI", "LLM fine-tuning",
    "Local LLM Supervised Fine-Tuning (SFT) pipeline with hybrid deterministic guardrails and premium dashboard UI",
    "Python, Transformers, TRL, Streamlit"],
  ["EcoSort AI", "Waste sorting dashboard",
    "Autonomous waste sorting gateway & telemetry dashboard with live threshold alerts and cluster hardware diagnostics.",
    "React (TS), EmailJS, Tailwind CSS"],
  ["Guard IQ", "Road safety assistant",
    "AI-powered road safety & smart driving assistant with ADAS features",
    "React, Gemini AI, Firebase"],
  ["Arogya Mitra AI", "Healthcare assistant",
    "Smart healthcare accessibility assistant powered by AI",
    "Python, Streamlit, AI"],
  ["Quick Rescue", "Emergency response",
    "Emergency response & rescue management platform",
    "Full Stack"],
  ["ChronoTrack", "Chrome extension",
    "Chrome extension for real-time time tracking and detailed productivity analytics",
    "JavaScript, HTML, CSS, Chrome API"],
  ["SyncDoc", "Collaborative editor",
    "Real-time collaborative document editor supporting seamless multi-user editing",
    "React, Node.js, WebSockets"],
  ["Talkive", "Chat application",
    "Real-time chat application with instant messaging and dynamic UI",
    "Node.js, Express, Socket.io"],
  ["API Gateway Hub", "Backend system",
    "Backend API integration system for unified data fetching and routing",
    "Node.js, Express, REST APIs"],
  ["Music Player", "Web app",
    "Interactive JavaScript music player with modern UI",
    "HTML, CSS, JavaScript"],
  ["Build A Calculator", "Web app",
    "Responsive calculator application with clean design",
    "HTML, CSS, JavaScript"],
  ["Twitter Sentiment Analysis", "Machine learning",
    "Machine Learning-based sentiment prediction system",
    "Python, ML"],
  ["Spam Email Classifier", "Natural language processing",
    "AI/ML model to classify spam & legitimate emails",
    "Python, NLP"],
  ["Poshan Mitra AI", "Child nutrition",
    "AI-Powered Child Nutrition & Early At-Risk Malnutrition (SAM/MAM) Detection System",
    "React, TypeScript, Tailwind CSS, Firebase, Google Gemini API"],
];

const logos: Record<string, string> = {
  React: "react-mono.svg",
  Python: "python-mono.svg",
  Firebase: "firebase-mono.svg",
};
const colors = ["#1d4ed8", "#047857", "#6d28d9", "#b45309", "#be123c"];

// makes a cover image from the title, so no image files are needed
const cover = (title: string, color: string) => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800"><rect width="1200" height="800" fill="${color}"/><text x="600" y="420" fill="white" font-family="sans-serif" font-size="72" text-anchor="middle">${title}</text></svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
};

const projects: Project[] = list.map(([title, category, description, tech], i) => ({
  id: title,
  title,
  category,
  src: cover(title, colors[i % colors.length]),
  screenshots: [],
  skills: {
    frontend: tech
      .split(", ")
      .map((t) => (logos[t] ? brand(t, logos[t]) : text(t, t.slice(0, 2)))),
    backend: [],
  },
  live: "#",
  content: <TypographyP className="font-mono">{description}</TypographyP>,
}));

export default projects;