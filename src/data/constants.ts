// thoda zada ts ho gya idhar
// order = keycap layout, 6 per row
export enum SkillNames {
  PYTHON = "python",
  JAVA = "java",
  JS = "js",
  TS = "ts",
  HTML = "html",
  CSS = "css",
  REACT = "react",
  NEXTJS = "nextjs",
  NODEJS = "nodejs",
  TAILWIND = "tailwind",
  MONGODB = "mongodb",
  MYSQL = "mysql",
  SQLITE = "sqlite",
  FIREBASE = "firebase",
  GIT = "git",
  GITHUB = "github",
  DOCKER = "docker",
  VSCODE = "vscode",
  FIGMA = "figma",
  SKLEARN = "sklearn",
  PREMIERE = "premiere",
  PHOTOSHOP = "photoshop",
  ILLUSTRATOR = "illustrator",
  CANVA = "canva",
}
export type Skill = {
  id: number;
  name: string;
  label: string;
  shortDescription: string;
  color: string;
  icon: string;
  /** Optional local artwork for the 3D key; falls back to icon. */
  keyboardIcon?: string;
  /** Plastic color of the 3D keycap; independent of the HTML brand accent. */
  keyboardColor?: string;
  /** Browser KeyboardEvent.code, e.g. KeyJ. Defaults to the displayed key order. */
  shortcut?: string;
};
export const SKILLS: Record<SkillNames, Skill> = {
  [SkillNames.PYTHON]: {
    id: 1,
    name: "python",
    label: "Python",
    shortDescription: "import brain; print('ship it')",
    color: "#3776ab",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
    keyboardColor: "#2b6cb0",
  },
  [SkillNames.JAVA]: {
    id: 2,
    name: "java",
    label: "Java",
    shortDescription: "write once, debug everywhere ☕",
    color: "#f89820",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg",
    keyboardColor: "#e8760c",
  },
  [SkillNames.JS]: {
    id: 3,
    name: "js",
    label: "JavaScript",
    shortDescription: "makes the web move",
    color: "#f0db4f",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
    keyboardColor: "#ff9408",
  },
  [SkillNames.TS]: {
    id: 4,
    name: "ts",
    label: "TypeScript",
    shortDescription: "JavaScript, but with a seatbelt",
    color: "#007acc",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg",
    keyboardColor: "#008fd5",
  },
  [SkillNames.HTML]: {
    id: 5,
    name: "html",
    label: "HTML5",
    shortDescription: "the skeleton of every page",
    color: "#e34f26",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
    keyboardColor: "#e34f26",
  },
  [SkillNames.CSS]: {
    id: 6,
    name: "css",
    label: "CSS3",
    shortDescription: "centering divs since forever",
    color: "#1572b6",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",
    keyboardColor: "#1572b6",
  },
  [SkillNames.REACT]: {
    id: 7,
    name: "react",
    label: "React",
    shortDescription: "components all the way down",
    color: "#61dafb",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
    keyboardColor: "#00cce8",
  },
  [SkillNames.NEXTJS]: {
    id: 8,
    name: "nextjs",
    label: "Next.js",
    shortDescription: "React, ready for production",
    color: "#888888",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg",
    keyboardIcon: "/assets/keyboard/logos/nextjs.svg",
    keyboardColor: "#333537",
  },
  [SkillNames.NODEJS]: {
    id: 9,
    name: "nodejs",
    label: "Node.js",
    shortDescription: "JavaScript on the server",
    color: "#6cc24a",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
    keyboardColor: "#00952c",
  },
  [SkillNames.TAILWIND]: {
    id: 10,
    name: "tailwind",
    label: "Tailwind CSS",
    shortDescription: "utility classes, fast UI",
    color: "#38bdf8",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg",
    keyboardColor: "#00bfd8",
  },
  [SkillNames.MONGODB]: {
    id: 11,
    name: "mongodb",
    label: "MongoDB",
    shortDescription: "documents over tables",
    color: "#47a248",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg",
    keyboardColor: "#00a35c",
  },
  [SkillNames.MYSQL]: {
    id: 12,
    name: "mysql",
    label: "MySQL",
    shortDescription: "SELECT * FROM skills;",
    color: "#4479a1",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg",
    keyboardColor: "#00618a",
  },
  [SkillNames.SQLITE]: {
    id: 13,
    name: "sqlite",
    label: "SQLite",
    shortDescription: "a whole database in one file",
    color: "#0f80cc",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/sqlite/sqlite-original.svg",
    keyboardColor: "#0f80cc",
  },
  [SkillNames.FIREBASE]: {
    id: 14,
    name: "firebase",
    label: "Firebase",
    shortDescription: "auth and data, sorted",
    color: "#ffca28",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-original.svg",
    keyboardColor: "#ff9100",
  },
  [SkillNames.GIT]: {
    id: 15,
    name: "git",
    label: "Git",
    shortDescription: "commit early, commit often",
    color: "#f1502f",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
    keyboardColor: "#ff4622",
  },
  [SkillNames.GITHUB]: {
    id: 16,
    name: "github",
    label: "GitHub",
    shortDescription: "where the code lives",
    color: "#8b949e",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg",
    keyboardIcon: "https://cdn.simpleicons.org/github/FFFFFF",
    keyboardColor: "#24292f",
  },
  [SkillNames.DOCKER]: {
    id: 17,
    name: "docker",
    label: "Docker",
    shortDescription: "works on my container 🐳",
    color: "#2496ed",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg",
    keyboardColor: "#009fe8",
  },
  [SkillNames.VSCODE]: {
    id: 18,
    name: "vscode",
    label: "VS Code",
    shortDescription: "home base for code",
    color: "#007acc",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg",
    keyboardColor: "#1f6fb2",
  },
  [SkillNames.FIGMA]: {
    id: 19,
    name: "figma",
    label: "Figma",
    shortDescription: "design first, then build",
    color: "#a259ff",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg",
    keyboardColor: "#2c2c2c",
  },
  [SkillNames.SKLEARN]: {
    id: 20,
    name: "sklearn",
    label: "Scikit-Learn",
    shortDescription: "fit, predict, repeat",
    color: "#f7931e",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/scikitlearn/scikitlearn-original.svg",
    keyboardColor: "#3499cd",
  },
  [SkillNames.PREMIERE]: {
    id: 21,
    name: "premiere",
    label: "Premiere Pro",
    shortDescription: "cuts, transitions, done",
    color: "#9999ff",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/premierepro/premierepro-original.svg",
    keyboardColor: "#2a0a4a",
  },
  [SkillNames.PHOTOSHOP]: {
    id: 22,
    name: "photoshop",
    label: "Photoshop",
    shortDescription: "pixel perfect edits",
    color: "#31a8ff",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/photoshop/photoshop-original.svg",
    keyboardColor: "#001e36",
  },
  [SkillNames.ILLUSTRATOR]: {
    id: 23,
    name: "illustrator",
    label: "Illustrator",
    shortDescription: "vectors that scale",
    color: "#ff9a00",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/illustrator/illustrator-plain.svg",
    keyboardColor: "#330000",
  },
  [SkillNames.CANVA]: {
    id: 24,
    name: "canva",
    label: "Canva",
    shortDescription: "quick creatives for outreach",
    color: "#00c4cc",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/canva/canva-original.svg",
    keyboardColor: "#7d2ae8",
  },
};

export type Experience = {
  id: number;
  // multiple periods = returning stint, avoids a duplicate card
  periods: { start: string; end: string }[];
  title: string;
  company: string;
  description: string[];
  skills: SkillNames[];
};

export const EXPERIENCE: Experience[] = [
  {
    id: 1,
    periods: [{ start: "July 2026", end: "Present" }],
    title: "District AI Fellow & AI Facilitator",
    company: "1M1B (1 Million for 1 Billion)",
    description: [
      "Driving grassroots AI enablement by facilitating hands-on artificial intelligence workshops and digital literacy initiatives across the district.",
      "Mentoring students and young innovators in building applied AI/ML solutions targeting local and societal challenges.",
    ],
    skills: [],
  },
  {
    id: 2,
    periods: [{ start: "May 2026", end: "July 2026" }],
    title: "AI & Green Skills Intern",
    company: "1M1B (1 Million for 1 Billion)",
    description: [
      "Developed AI/ML prototypes to solve real-world sustainability and environmental challenges.",
      "Applied data analytics and predictive modeling to optimize development metrics.",
    ],
    skills: [],
  },
  {
    id: 3,
    periods: [{ start: "May 2026", end: "Oct 2026" }],
    title: "Media Team Co-Head",
    company: "Abhikalp Technical Club · BBDNIIT",
    description: [
      "Co-led digital branding and high-impact promotional campaigns for institutional technical events.",
      "Designed premium promotional assets using Adobe Photoshop & Illustrator to scale student outreach.",
    ],
    skills: [SkillNames.PHOTOSHOP, SkillNames.ILLUSTRATOR],
  },
  {
    id: 4,
    periods: [{ start: "Nov 2025", end: "Present" }],
    title: "Member",
    company: "Google Developer Groups on Campus (GDGOC)",
    description: [
      "Collaborating in AI/ML study jams, hackathons, and technical workshops focused on modern software ecosystems.",
    ],
    skills: [],
  },
];

export const EDUCATION = [
  {
    degree: "B.Tech – Computer Science & Engineering (Artificial Intelligence)",
    school: "Babu Banarasi Das Northern India Institute of Technology (BBDNIIT), Lucknow",
    period: "2024 - 2028",
  },
  {
    degree: "Intermediate (10+2) – Science",
    school: "Rani Laxmi Bai Memorial Inter College, Lucknow",
    period: "2018 - 2024",
  },
];

export const themeDisclaimers = {
  light: [
    "Warning: Light mode emits a gazillion lumens of pure radiance!",
    "Caution: Light mode ahead! Please don't try this at home.",
    "Only trained professionals can handle this much brightness. Proceed with sunglasses!",
    "Brace yourself! Light mode is about to make everything shine brighter than your future.",
    "Flipping the switch to light mode... Are you sure your eyes are ready for this?",
  ],
  dark: [
    "Light mode? I thought you went insane... but welcome back to the dark side!",
    "Switching to dark mode... How was life on the bright side?",
    "Dark mode activated! Thanks you from the bottom of my heart, and my eyes too.",
    "Welcome back to the shadows. How was life out there in the light?",
    "Dark mode on! Finally, someone who understands true sophistication.",
  ],
};
