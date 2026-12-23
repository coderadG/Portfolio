// All portfolio content lives here. Edit this file to update the site.

export const profile = {
  name: "Radhika Goel",
  firstName: "Radhika",
  role: "Software Engineer",
  headline: "B.Tech EE · IIT Delhi · Incoming intern at Texas Instruments",
  tagline:
    "Electrical Engineering undergrad at IIT Delhi working across speech AI, low-latency C++ systems, edge-AI, and full-stack apps.",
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

export const about = {
  paragraphs: [
    "I'm an Electrical Engineering undergraduate at IIT Delhi who likes problems where the details matter: shaving microseconds off an order book, recovering voice packets before a playout deadline, or teaching a speech model to get phone numbers right.",
    "I've built edge-AI traffic control on TI hardware, fine-tuned a streaming Hindi→English speech translation model that won bronze at Inter-IIT 15.0, and shipped agentic and full-stack apps. Outside of that I coordinate DevClub and the Electrical Engineering Society, and serve as Technical Secretary of Himadri House.",
  ],
  now: [
    { label: "Next", value: "Digital Intern at Texas Instruments, summer 2027" },
    { label: "Exploring", value: "Streaming speech models and LLM fine-tuning" },
    { label: "Leading", value: "DevClub & EES coordinator at IIT Delhi" },
  ],
};

export const journey = [
  { date: "2024", title: "Joined IIT Delhi", detail: "JEE Advanced AIR 4925; Reliance Foundation and FFE scholar." },
  { date: "2025", title: "NXP Women in Tech", detail: "Selected among the top 75 of 18,000+ applicants." },
  { date: "2025", title: "Coordinator, DevClub & EES", detail: "Running workshops and mentorship for 1,000+ students." },
  { date: "May 2026", title: "TI WiSH, 2nd of 45+", detail: "Edge-AI traffic control on the TDA4VM at Texas Instruments." },
  { date: "Dec 2026", title: "Inter-IIT 15.0 Bronze", detail: "Streaming Hindi→English speech translation for Sarvam AI." },
  { date: "May 2027", title: "Digital Intern, TI", detail: "Joining Texas Instruments India for the summer.", upcoming: true },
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
      "Decoder verified byte-exact on all 3,200 erasure patterns",
    ],
    icon: "signal",
    hue: 200,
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
    links: [{ label: "Visit site", href: "https://ees.iitd.ac.in/", type: "live" }],
  },
];

export type MiniProject = {
  title: string;
  kind: string;
  period: string;
  summary: string;
  stack: string[];
  href?: string;
};

export const moreProjects: MiniProject[] = [
  {
    title: "ChatIITD",
    kind: "Agentic RAG · Team project",
    period: "Sep – Oct 2025",
    summary:
      "Answers IIT Delhi academic-rule and course questions across 17 programme structures, combining Qdrant vector search with SQL lookups behind a FastAPI backend.",
    stack: ["FastAPI", "Qdrant", "SQL", "Docker"],
    href: "https://github.com/coderadG/ChatIITD-backend",
  },
  {
    title: "Multi-Agent LLM Assistant",
    kind: "LangChain · CSoT 2025",
    period: "May – Jun 2025",
    summary:
      "A Groq-hosted Llama model answers each question, and a Gemini model reviews the answer when asked to double-check it. A second script turns LLM replies into schema-validated JSON, repairing invalid output.",
    stack: ["Python", "LangChain", "Groq", "Gemini"],
    href: "https://github.com/coderadG/Gen-ai-",
  },
  {
    title: "Artemis",
    kind: "Android · Inter-IIT Tech Meet 14.0",
    period: "Nov – Dec 2025",
    summary:
      "AI-powered Android image editor for Adobe's problem statement. Built the Jetpack Compose editor with zoom, rotation, and mirroring on MVVM state.",
    stack: ["Kotlin", "Jetpack Compose", "MVVM"],
    href: "https://github.com/coderadG/Artemis",
  },
  {
    title: "DTMF Keypad Generator",
    kind: "Embedded C",
    period: "2026",
    summary:
      "Telephone keypad tones on a 1-bit speaker pin of an MSPM0 microcontroller. A trig identity reduces each tone to the sign of two phase counters — no sin(), no lookup table, no FPU.",
    stack: ["C", "MSPM0", "DSP"],
    href: "https://github.com/coderadG/dtmf-generator",
  },
  {
    title: "I2C Master Controller",
    kind: "Verilog · Team project",
    period: "2026",
    summary:
      "NXP Women in Tech team project. Wrote the project synopsis, then built the byte-level controller: a finite-state machine that sequences each I2C read or write, checks the slave's acknowledgements, and its self-checking testbench.",
    stack: ["Verilog", "RTL", "GTKWave"],
    href: "https://github.com/coderadG/i2c_master_project",
  },
];

const devicon = (path: string) => `https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${path}`;

export type Skill = { name: string; icon?: string; invert?: boolean };

export const skillGroups: { title: string; skills: Skill[] }[] = [
  {
    title: "Languages",
    skills: [
      { name: "Python", icon: devicon("python/python-original.svg") },
      { name: "C / C++", icon: devicon("cplusplus/cplusplus-original.svg") },
      { name: "JavaScript", icon: devicon("javascript/javascript-original.svg") },
      { name: "Kotlin", icon: devicon("kotlin/kotlin-original.svg") },
      { name: "Verilog" },
    ],
  },
  {
    title: "ML / AI",
    skills: [
      { name: "PyTorch", icon: devicon("pytorch/pytorch-original.svg") },
      { name: "Hugging Face" },
      { name: "LLM Fine-Tuning (SFT, GRPO)" },
      { name: "Reinforcement Learning" },
      { name: "RAG" },
      { name: "LangChain" },
    ],
  },
  {
    title: "Speech & Signals",
    skills: [
      { name: "ASR" },
      { name: "TTS" },
      { name: "CTC Forced Alignment" },
      { name: "Speech Translation" },
      { name: "DSP" },
      { name: "Forward Error Correction" },
    ],
  },
  {
    title: "Frameworks",
    skills: [
      { name: "React", icon: devicon("react/react-original.svg") },
      { name: "Node.js", icon: devicon("nodejs/nodejs-original.svg") },
      { name: "Express", icon: devicon("express/express-original.svg"), invert: true },
      { name: "FastAPI", icon: devicon("fastapi/fastapi-original.svg") },
      { name: "Jetpack Compose", icon: devicon("jetpackcompose/jetpackcompose-original.svg") },
    ],
  },
  {
    title: "Data & Cloud",
    skills: [
      { name: "Qdrant" },
      { name: "MongoDB", icon: devicon("mongodb/mongodb-original.svg") },
      { name: "Firebase", icon: devicon("firebase/firebase-original.svg") },
      { name: "GCP", icon: devicon("googlecloud/googlecloud-original.svg") },
      { name: "Oracle Cloud", icon: devicon("oracle/oracle-original.svg") },
      { name: "AWS" },
    ],
  },
  {
    title: "Tools",
    skills: [
      { name: "Git", icon: devicon("git/git-original.svg") },
      { name: "Linux", icon: devicon("linux/linux-original.svg") },
      { name: "Docker", icon: devicon("docker/docker-original.svg") },
      { name: "WebSockets" },
      { name: "REST APIs" },
      { name: "Postman", icon: devicon("postman/postman-original.svg") },
    ],
  },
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
    title: "Notable Contribution Award",
    org: "Electrical Engineering Society, IIT Delhi",
    year: "2026",
    detail: "Presented by the Head of the Electrical Engineering Department for contributions to the society in 2025–26.",
  },
  {
    title: "NXP Women in Tech Scholar",
    org: "NXP India",
    year: "2025",
    detail: "Selected among the top 75 from 18,000+ applicants for technical excellence.",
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
  milestones: [
    { title: "JEE Advanced", year: "2024", result: "AIR 4925", note: "top 2.8% of 180,000+ candidates" },
    { title: "JEE Main", year: "2024", result: "99.33 %ile", note: "top 0.67% of 1.4 million+ candidates" },
    { title: "Class XII (CBSE)", year: "2024", result: "98.8%", note: "District topper · Vardhman Academy, Meerut" },
    { title: "Class X (CBSE)", year: "2022", result: "99.4%", note: "Vardhman Academy, Meerut" },
  ],
};

export const navItems = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "involvement", label: "Involvement" },
  { id: "contact", label: "Contact" },
];
