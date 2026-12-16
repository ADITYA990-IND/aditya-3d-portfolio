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
const details = (year: string, points: string[]) => (
  <div>
    <TypographyP className="font-mono text-center">{year}</TypographyP>
    <ul className="list-disc ml-5 space-y-3 font-mono">
      {points.map((point) => (
        <li key={point}>{point}</li>
      ))}
    </ul>
  </div>
);

const projects: Project[] = [
  {
    id: "guardiq",
    category: "AI road safety assistant",
    title: "Guard IQ",
    src: "/assets/projects-screenshots/guardiq.svg",
    screenshots: [],
    skills: {
      frontend: [brand("React", "react-mono.svg"), text("Gemini AI", "AI"), brand("Firebase", "firebase-mono.svg")],
      backend: [],
    },
    // add your links here; "#" hides the button
    live: "#",
    content: details("2026", [
      "Engineered an AI-powered smart driving assistant integrating advanced ADAS features for real-time road safety analytics.",
      "Implemented secure user data management with Firebase alongside a high-performance, dynamic user interface.",
    ]),
  },
  {
    id: "arogya",
    category: "Healthcare assistant",
    title: "Arogya Mitra AI",
    src: "/assets/projects-screenshots/arogya.svg",
    screenshots: [],
    skills: {
      frontend: [brand("Python", "python-mono.svg"), text("Streamlit", "St"), text("NLP", "NLP")],
      backend: [],
    },
    // add your links here; "#" hides the button
    live: "#",
    content: details("2025 – Present", [
      "Built an AI healthcare platform utilizing natural language processing for real-time symptom analysis and medical insights.",
      "Developed a responsive, multilingual user interface supporting regional languages to bridge healthcare accessibility barriers.",
    ]),
  },
  {
    id: "sentiment",
    category: "Machine learning",
    title: "Twitter Sentiment Analysis",
    src: "/assets/projects-screenshots/sentiment.svg",
    screenshots: [],
    skills: {
      frontend: [brand("Python", "python-mono.svg"), text("Scikit-Learn", "SK")],
      backend: [],
    },
    // add your links here; "#" hides the button
    live: "#",
    content: details("2026", [
      "Developed a predictive Machine Learning system to analyze and classify live social media feeds into distinct sentiment categories.",
      "Optimized data preprocessing pipelines, including tokenization and vectorization, to ensure high prediction accuracy metrics.",
    ]),
  },
  {
    id: "spam",
    category: "Natural language processing",
    title: "Spam Email Classifier",
    src: "/assets/projects-screenshots/spam.svg",
    screenshots: [],
    skills: {
      frontend: [brand("Python", "python-mono.svg"), text("NLP", "NLP"), text("Predictive Modeling", "ML")],
      backend: [],
    },
    // add your links here; "#" hides the button
    live: "#",
    content: details("2026", [
      "Built a text classification system utilizing Natural Language Processing (NLP) to detect and filter out malicious or spam emails.",
      "Trained predictive models on structured datasets to maximize classification precision and lower false-positive rates.",
    ]),
  },
];
export default projects;
