// All portfolio content lives here. Edit this file to update the site.

export const profile = {
  name: "Radhika Goel",
  firstName: "Radhika",
  role: "Software Engineer",
  headline: "B.Tech EE · IIT Delhi · Incoming intern at Texas Instruments",
  tagline:
    "I work on problems where milliseconds and accuracy both matter: streaming speech translation that gets phone numbers right, voice packets recovered before their playout deadline, and C++ order matching.",
  location: "IIT Delhi, India",
  email: "radhikagoel477@gmail.com",
  availability: "Email is the fastest way to reach me.",
  resumeUrl:
    "https://drive.google.com/file/d/1ka_gOzuysocL8W_W1KMt7sLqiH3rFylF/view?usp=sharing",
  photo: "/images/radhika.jpg",
  socials: {
    github: "https://github.com/coderadG",
    linkedin: "https://www.linkedin.com/in/25-radhika-goel/",
    leetcode: "https://leetcode.com/u/coderadG/",
    codeforces: "https://codeforces.com/profile/coderadG",
  },
};

export const stats = [
  { value: "Bronze", label: "Inter-IIT Tech Meet 15.0, Sarvam AI speech translation" },
  { value: "2nd of 45+", label: "Texas Instruments WiSH edge-AI challenge" },
  { value: "Top 1.5%", label: "Google India Big Code Challenge" },
  { value: "Top 75", label: "of 18,000+ applicants, NXP Women in Tech" },
];

export type Experience = {
  company: string;
  role: string;
  period: string;
  upcoming?: boolean;
  points: string[];
  stack: string[];
  links?: { label: string; href: string }[];
};

export const experience: Experience[] = [
  {
    company: "Texas Instruments India",
    role: "Digital Intern",
    period: "May – Jul 2027",
    upcoming: true,
    points: [],
    stack: [],
  },
  {
    company: "Texas Instruments India",
    role: "Systems Engineering Trainee · WiSH Program",
    period: "May – Jun 2026",
    points: [
      "Built an edge-AI traffic management system on the TDA4VM with an RF mesh network, placing 2nd among 45+ teams.",
      "Developed C++ state-machine and RL-based adaptive signal control, cutting average wait time by 24% and raising throughput by 28.7% against a fixed-timer signal in simulation.",
      "Engineered fault-tolerant control software that cut emergency-vehicle delay by 84% versus the fixed-timer baseline in simulation, through adaptive signal priority.",
    ],
    stack: ["C++", "TDA4VM", "Reinforcement Learning", "FSM", "RF Mesh"],
    links: [{ label: "Traffic simulation", href: "https://smart-junction.vercel.app" }],
  },
];

export type ProjectIcon = "phone" | "chat" | "bot" | "signal" | "speech" | "chart" | "globe";

export type Project = {
  title: string;
  kind: string;
  period: string;
  badge?: string;
  award?: boolean;
  summary: string;
  stack: string[];
  highlights: string[];
  icon: ProjectIcon;
  hue: number;
  metric: { value: string; label: string };
  links: { label: string; href: string; type: "live" | "code" }[];
};

export const projects: Project[] = [
  {
    title: "Streaming Hindi→English Speech Translation",
    kind: "Sarvam AI · Inter-IIT 15.0",
    period: "Nov – Dec 2026",
    badge: "Bronze medal",
    award: true,
    summary:
      "Team project fine-tuning Hibiki-Zero 3B for real-time Hindi→English speech translation. I owned supervised fine-tuning, the Hindi forced aligner, and the inference server.",
    stack: ["PyTorch", "SFT", "GRPO", "WebSockets", "Docker"],
    highlights: [
      "Ran the supervised fine-tuning stage; with the team's GRPO and Best-of-N distillation on top, phone-number accuracy rose from 32% to 91% and spoken-entity accuracy from 72.9% to 85.7%",
      "Built a word-level Hindi forced aligner over 148.9 h of audio, raising 50 ms boundary accuracy from 63% to 83%",
      "Built the Dockerized WebSocket inference server: 35.9 ms to process each 80 ms audio frame on an H100",
    ],
    icon: "speech",
    hue: 30,
    metric: { value: "32% → 91%", label: "phone-number accuracy, team result" },
    links: [
      {
        label: "Live demo",
        href: "https://cobalt-meadow-6464.centralindia.cloudapp.azure.com/pilot/s2s_demo/#evl-nere_0043",
        type: "live",
      },
    ],
  },
  {
    title: "Real-Time Voice Packet Recovery",
    kind: "C++ · Plivo systems assignment",
    period: "Jun – Jul 2026",
    summary:
      "Streams 20 ms voice frames through a relay that drops, delays, reorders, and duplicates packets, and plays them out on time.",
    stack: ["C++", "UDP", "Reed–Solomon", "GF(256)"],
    highlights: [
      "RS(5,3) forward error correction: every 3 frames ship as 5 packets, and any 2 losses or late arrivals per block are rebuilt without a retransmission round trip",
      "Under 1% frame loss on both test networks (raw loss up to 5.4%) at 60 ms and 110 ms playout delay, using 1.73× bandwidth",
      "Decoder verified byte-exact on every recoverable erasure pattern (up to 2 of 5 packets) across 3,200 randomized trials",
    ],
    icon: "signal",
    hue: 200,
    metric: { value: "< 1%", label: "frame loss on a 5.4%-loss network" },
    links: [
      { label: "Source", href: "https://github.com/coderadG/plivo-systems-2024EE10789", type: "code" },
    ],
  },
  {
    title: "Limit Order Book Engine",
    kind: "C++ · Self-project",
    period: "Mar – Apr 2026",
    summary:
      "A limit order book engine that processes trade messages and publishes market data, with robust handling of malformed input.",
    stack: ["C++", "Data Structures", "Multithreading"],
    highlights: [
      "Price levels in a std::map of doubly-linked lists: O(log n) level lookup with a FIFO queue per level for time priority",
      "Moved logging off the hot path to a background thread, cutting the cost of each mid-quote output from 3,100 ns to 679 ns",
    ],
    icon: "chart",
    hue: 150,
    metric: { value: "679 ns", label: "per mid-quote output, down from 3,100 ns" },
    links: [],
  },
  {
    title: "EES IIT Delhi Website",
    kind: "Next.js · Official society site",
    period: "2026",
    badge: "Built solo",
    summary:
      "Designed and built, single-handedly, the official website of the Electrical Engineering Society at IIT Delhi.",
    stack: ["Next.js", "React", "Static export"],
    highlights: [
      "Resource library of notes, past papers, and labs organized by year, semester, and course",
      "Events, newsletter, team, alumni stories, and gallery, deployed on the institute's servers",
    ],
    icon: "globe",
    hue: 250,
    metric: { value: "54 courses", label: "and 258 study resources indexed" },
    links: [{ label: "Visit site", href: "https://ees.iitd.ac.in/", type: "live" }],
  },
];

export type MiniProject = {
  title: string;
  kind: string;
  summary: string;
  href?: string;
};

export const moreProjects: MiniProject[] = [
  {
    title: "ChatIITD",
    kind: "Agentic RAG · FastAPI, Qdrant",
    summary: "Answers IIT Delhi academic-rule and course questions across 17 programme structures, combining vector search with SQL lookups.",
    href: "https://github.com/coderadG/ChatIITD-backend",
  },
  {
    title: "DTMF Keypad Generator",
    kind: "Embedded C · MSPM0",
    summary: "Telephone keypad tones on a 1-bit speaker pin, using a trig identity instead of sin(), lookup tables, or an FPU.",
    href: "https://github.com/coderadG/dtmf-generator",
  },
  {
    title: "I2C Master Controller",
    kind: "Verilog · Team project",
    summary: "RTL design and verification of a configurable I2C master with a testbench, slave model, and scoreboard.",
    href: "https://github.com/coderadG/i2c_master_project",
  },
  {
    title: "Multi-Agent LLM Assistant",
    kind: "LangChain · Groq, Gemini",
    summary: "One model answers and another verifies before output, with schema validation and fallbacks; ~2 s average latency.",
    href: "https://github.com/coderadG/Gen-ai-",
  },
  {
    title: "Artemis",
    kind: "Android · Inter-IIT 14.0",
    summary: "Built the Jetpack Compose editor (zoom, rotation, mirroring) for an AI-powered image editing app on Adobe's problem statement.",
    href: "https://github.com/coderadG/Artemis",
  },
];

export const skillGroups: { title: string; skills: string[] }[] = [
  { title: "Languages", skills: ["C / C++", "Python", "Verilog", "JavaScript", "Kotlin"] },
  { title: "ML / AI", skills: ["PyTorch", "LLM fine-tuning (SFT, GRPO)", "Reinforcement learning", "RAG", "Hugging Face"] },
  { title: "Speech & signals", skills: ["Streaming speech translation", "CTC forced alignment", "ASR / TTS", "DSP", "Forward error correction"] },
  { title: "Systems & web", skills: ["UDP / WebSockets", "Multithreading", "FastAPI", "React / Next.js", "Node.js"] },
  { title: "Infra & tools", skills: ["Docker", "Linux", "Git", "AWS / GCP", "Qdrant", "MongoDB"] },
];

export const leadership = [
  {
    org: "DevClub, IIT Delhi",
    role: "Coordinator (formerly Executive)",
    period: "2025 – Present",
    points: [
      "Lead technical workshops, coding events, and mentorship programs reaching 1,000+ students across the institute.",
    ],
  },
  {
    org: "Electrical Engineering Society, IIT Delhi",
    role: "Coordinator (formerly Executive)",
    period: "2025 – Present",
    points: [
      "Built a 380+ member alumni network and started the “Then vs Now” feature series.",
      "Coordinated Trackathon for the department.",
    ],
  },
  {
    org: "Himadri House, IIT Delhi",
    role: "Technical Secretary",
    period: "2026 – Present",
    points: [
      "Lead the hostel's technical activities, organizing hackathons and skill-building workshops for all residents.",
    ],
  },
];

export const honors = [
  {
    title: "Atlassian FastTrack Finalist",
    org: "Atlassian",
    year: "2026",
    detail: "Team-challenge finalist; one of 90 participants chosen from 300+ applicants.",
  },
  {
    title: "Reliance Foundation Scholar",
    org: "Reliance Foundation",
    year: "2024",
    detail: "Undergraduate scholarship for academic merit and potential.",
  },
  {
    title: "FFE Scholar",
    org: "Foundation for Excellence",
    year: "2024",
    detail: "Awarded under the IIT Delhi Alumni Association program.",
  },
];

export const education = {
  primary: {
    degree: "B.Tech in Electrical Engineering",
    school: "Indian Institute of Technology Delhi",
    period: "2024 – 2028",
    score: "8.19",
    scoreLabel: "CGPA / 10",
    courses: [
      "Data Structures & Algorithms",
      "Linear Algebra",
      "Probability & Stochastic Processes",
      "Signals & Systems",
    ],
  },
  entrance: "JEE Advanced 2024: AIR 4925, top 2.8% of 180,000+ candidates",
};

export const navItems = [
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "involvement", label: "Involvement" },
  { id: "contact", label: "Contact" },
];
