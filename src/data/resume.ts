export const PERSONAL = {
  name: "Manish Bharath",
  fullName: "Manish Bharath M",
  title: "Software Engineer",
  subtitle: "Building the future with code, one commit at a time.",
  location: "Chennai, Tamil Nadu",
  email: "manishbarath17@gmail.com",
  phone: "+91 936 306 4194",
  resumeFile: "/assets/Manish_Bharath.pdf",
};

export const SOCIAL_LINKS = {
  github: "https://github.com/ManishBarath",
  linkedin: "https://linkedin.com/in/manish-barath",
  leetcode: "https://leetcode.com/u/barath04/",
  codeforces: "https://codeforces.com/profile/manishbarath",
  codechef: "https://www.codechef.com/users/barath17",
  email: "mailto:manishbarath17@gmail.com",
};

export const EDUCATION = {
  institution: "Chennai Institute of Technology",
  location: "Chennai",
  degree: "B.E. Computer Science",
  year: "Final Year",
  period: "2023 – 2027",
  cgpa: "8.8/10.0",
  coursework: [
    "Computer Architecture",
    "Computer Networks",
    "Operating Systems",
    "Software Engineering",
    "DBMS",
  ],
};

export const EXPERIENCE = [
  {
    id: "microsoft" as const,
    company: "Microsoft",
    role: "Software Engineering Intern",
    location: "Bangalore, India",
    period: "May 2026 – Jul 2026",
    logo: "/assets/microsoft.png",
    highlights: [
      "I used the Azure AI Foundry SDK to expand Edge Copilot’s evaluation suite from 17 to 33 evaluators.",
      "I built a pipeline to compare Edge Copilot with ChatGPT, Gemini and Microsoft 365 Copilot and chart how their results changed over time.",
      "I added knowledge retrieval to the tests so we could evaluate how agents found information as well as how they answered.",
    ],
  },
  {
    id: "hathor" as const,
    company: "Hathor Union",
    role: "Junior SDE Intern",
    location: "Chennai, India (remote)",
    period: "Mar 2025 – Aug 2025",
    logo: "/assets/Hathor-Logo.png",
    highlights: [
      "Engineered a cross-platform, full-stack data analytics platform using React Native, Micronaut, .NET (MAUI), and RemixJS.",
      "Designed a user interface that reduced the time spent manipulating and managing large data files by 60%.",
      "Prototyped .NET MAUI's file-processing through a file-upload page that ingested files and generated analytics output.",
    ],
  },
  {
    id: "gogosoon" as const,
    company: "Gogosoon Private Limited",
    role: "Junior Technologist Intern",
    location: "Chennai, India (offline)",
    period: "Aug 2024 – Sep 2024",
    logo: "/assets/gogosoon.png",
    highlights: [
      "Developed a bulk-email application that delivers advertisement videos to over 1,000 recipients per campaign.",
      "Automated subtitle generation for advertisement videos with Video.js and whisperX, reducing manual effort by 80%.",
      "Co-developed a course-management web app that cut administration time by 60%, saving 50 hours monthly.",
    ],
  },
];

export const PROJECTS = [
  {
    id: "kitrex",
    name: "Kitrex",
    isFlagship: true,
    tech: [
      "Express.js",
      "Next.js",
      "React Native",
      "Firebase",
      "RemixJS",
      "Razorpay",
    ],
    logo: "/assets/kitrex-logo.png",
    link: "https://play.google.com/store/apps/details?id=com.masstudios.rent&hl=en-US",
    appStoreLink: "https://apps.apple.com/ar/app/kitrex/id6748595445",
    highlights: [
      "Shipped a cross-platform application for gear-rental management, featuring KYC verification and delivery tracking.",
      "Created a slot-based booking system with real-time availability tracking and automatic double-booking conflict resolution.",
      "Delivered an admin dashboard with equipment tracking, gear management, and analytics for over 500 buyers and sellers.",
    ],
  },
  {
    id: "prep2pro",
    name: "Prep2Pro",
    isFlagship: false,
    tech: [
      "TypeScript",
      "Next.js",
      "Tailwind CSS",
      "BERT",
      "Flask",
      "Supabase",
    ],
    github: "https://github.com/Club-Celestius/PREP2PRO-codered25",
    highlights: [
      "Co-built a full-stack AI-powered interview prep platform with session-aware, realistic simulations.",
      "Integrated real-time WebSocket interactions and an adaptive follow-up loop, improving conversational coherence by 70%.",
      "Fine-tuned a custom BERT model with RAG, boosting question relevance and contextual accuracy by 90%.",
    ],
  },
  {
    id: "fsa",
    name: "Financial Sentiment Analysis",
    isFlagship: false,
    tech: ["Python", "Transformers", "Pandas", "Torch", "Weights & Biases"],
    github:
      "https://github.com/ManishBarath/Core-Course-Project-Financial-Sentimental-Analysis",
    highlights: [
      "Processed 3,000 stock-market headlines with FinBERT to classify financial sentiment as positive, negative, or neutral.",
      "Optimized batch inference by processing headlines in chunks of 100, improving throughput and reducing memory overhead.",
      "Tracked experiments in Weights & Biases with real-time logging, monitoring, and visualization of key model metrics.",
    ],
  },
];

export const SKILLS = {
  languages: ["C/C++", "C#", "Python", "JavaScript", "TypeScript"],
  frameworks: [".NET", "Next.js", "Express.js", "RemixJS", "React Native"],
  tools: ["Git/GitHub", "Postman", "Linux", "Firebase", "Supabase"],
  databases: ["SQL", "PostgreSQL", "MongoDB", "Sequelize", "TypeGraphQL"],
  core: ["DSA", "OOP", "COA & OS", "Gen-AI", "System Design"],
} as const;

export const SKILL_NODES = [
  // Languages
  { id: "cpp", label: "C/C++", group: "languages", x: 0.15, y: 0.25 },
  { id: "csharp", label: "C#", group: "languages", x: 0.08, y: 0.45 },
  { id: "python", label: "Python", group: "languages", x: 0.12, y: 0.6 },
  { id: "js", label: "JavaScript", group: "languages", x: 0.2, y: 0.75 },
  { id: "ts", label: "TypeScript", group: "languages", x: 0.18, y: 0.5 },
  // Frameworks
  { id: "dotnet", label: ".NET", group: "frameworks", x: 0.35, y: 0.2 },
  { id: "nextjs", label: "Next.js", group: "frameworks", x: 0.42, y: 0.38 },
  { id: "express", label: "Express.js", group: "frameworks", x: 0.38, y: 0.55 },
  { id: "remix", label: "RemixJS", group: "frameworks", x: 0.45, y: 0.72 },
  { id: "rn", label: "React Native", group: "frameworks", x: 0.32, y: 0.82 },
  // Tools
  { id: "git", label: "Git/GitHub", group: "tools", x: 0.58, y: 0.15 },
  { id: "linux", label: "Linux", group: "tools", x: 0.65, y: 0.32 },
  { id: "firebase", label: "Firebase", group: "tools", x: 0.6, y: 0.5 },
  { id: "supabase", label: "Supabase", group: "tools", x: 0.55, y: 0.68 },
  { id: "postman", label: "Postman", group: "tools", x: 0.62, y: 0.82 },
  // Databases
  { id: "sql", label: "SQL", group: "databases", x: 0.78, y: 0.22 },
  { id: "postgres", label: "PostgreSQL", group: "databases", x: 0.85, y: 0.4 },
  { id: "mongo", label: "MongoDB", group: "databases", x: 0.82, y: 0.58 },
  { id: "sequelize", label: "Sequelize", group: "databases", x: 0.74, y: 0.5 },
  { id: "graphql", label: "TypeGraphQL", group: "databases", x: 0.88, y: 0.75 },
  // Core CS
  { id: "dsa", label: "DSA", group: "core" },
  { id: "oop", label: "OOP", group: "core" },
  { id: "os", label: "COA & OS", group: "core" },
  { id: "ai", label: "Gen-AI", group: "core" },
  { id: "design", label: "System Design", group: "core" },
] as const;

export const SKILL_EDGES = [
  ["ts", "nextjs"],
  ["ts", "express"],
  ["ts", "remix"],
  ["ts", "rn"],
  ["js", "nextjs"],
  ["js", "express"],
  ["js", "rn"],
  ["python", "firebase"],
  ["python", "supabase"],
  ["csharp", "dotnet"],
  ["nextjs", "supabase"],
  ["nextjs", "firebase"],
  ["nextjs", "postgres"],
  ["express", "mongo"],
  ["express", "postgres"],
  ["express", "sql"],
  ["express", "sequelize"],
  ["ts", "sequelize"],
  ["sql", "sequelize"],
  ["firebase", "rn"],
  ["git", "linux"],
  ["sql", "postgres"],
  ["sql", "mongo"],
  ["cpp", "ts"],
  ["cpp", "python"],
  ["cpp", "dsa"],
  ["cpp", "oop"],
  ["cpp", "os"],
  ["csharp", "oop"],
  ["csharp", "sql"],
  ["dotnet", "sql"],
  ["dotnet", "oop"],
  ["python", "ai"],
  ["python", "dsa"],
  ["linux", "os"],
  ["linux", "python"],
  ["git", "js"],
  ["git", "ts"],
  ["postman", "express"],
  ["postman", "graphql"],
  ["graphql", "ts"],
  ["graphql", "postgres"],
  ["remix", "js"],
  ["remix", "postgres"],
  ["supabase", "postgres"],
  ["design", "sql"],
  ["design", "dsa"],
  ["design", "ai"],
  ["design", "os"],
];

export const CERTIFICATIONS = [
  {
    name: "JLPT - Japanese Language Proficiency Test (N4)",
    year: 2025,
    icon: "🇯🇵",
    link: "https://drive.google.com/file/d/1VXqMmJPAOYdQwiGLgk66g96AmAKZqjvH/view?usp=drive_link",
  },
  {
    name: "AWS Certified Cloud Practitioner",
    year: 2024,
    icon: "/assets/aws-logo.png",
    link: "https://cp.certmetrics.com/amazon/en/public/verify/credential/1f2e95b01dbc435ea861b43fc81cdef1",
  },
  {
    name: "NPTEL - Database Management System",
    year: 2023,
    icon: "/assets/nptl.png",
    link: "https://drive.google.com/file/d/1k81Op8wZSxmeoWvsPTfuE1j8kkkaz7UX/view?usp=sharing",
  },
  {
    name: "CISCO - Cyber Security Essentials",
    year: 2023,
    icon: "🛡️",
    link: "https://drive.google.com/file/d/1S6SapoZDv8V53f2EG6wPvmteVuWxuHzM/view?usp=sharing",
  },
  {
    name: "CISCO - Networking Essentials",
    year: 2023,
    icon: "🌐",
    link: "https://drive.google.com/file/d/1wCztOhn-l9YaTTJDVgL__IhZXm0GvXJp/view?usp=sharing",
  },
];

export const COMPETITIVE_PROGRAMMING = [
  {
    platform: "LeetCode",
    rating: "2156",
    solved: "800+",
    rank: "Top 1.09%",
    badge: "Guardian",
    extra: "Highest rank: 155 | Badges: 9",
    link: "https://leetcode.com/u/barath04/",
  },
  {
    platform: "Codeforces",
    rating: "1426",
    solved: "100+",
    rank: "Specialist",
    extra: "Highest rank 1749 in Round 174 (Div. 2)",
    link: "https://codeforces.com/profile/manishbarath",
  },
  {
    platform: "CodeChef",
    rating: "1807",
    solved: "239",
    rank: "4-Star",
    extra: "Highest rank 234 in Starters 167 (Div. 2)",
    link: "https://www.codechef.com/users/barath17",
  },
];

export const ACHIEVEMENTS = [
  {
    id: "microsoft",
    title: "Microsoft Internship",
    description:
      "Selected as a Software Engineering Intern at Microsoft, Bangalore.",
    icon: "💼",
  },
  {
    id: "ieee",
    title: "IEEE Publication",
    description:
      "Published 'Comparative Advances in Financial Sentiment Analysis' in IEEE Xplore.",
    icon: "📄",
    link: "https://ieeexplore.ieee.org/document/10914764",
  },
  {
    id: "leetcode",
    title: "LeetCode Guardian",
    description: "Max rating 2156 | Top 1.09% globally | 800+ problems solved.",
    icon: "🏆",
    link: "https://leetcode.com/u/barath04/",
  },
  {
    id: "codevita",
    title: "TCS CodeVita",
    description:
      "Global rank 365 in TCS CodeVita Round 1 (2024) — among the world's largest coding contests.",
    icon: "🌐",
  },
  {
    id: "japan",
    title: "Japan Student Exchange",
    description:
      "Selected for a Global Student Exchange Program with Shibaura Institute of Technology, Japan (14 days).",
    icon: "🇯🇵",
  },
  {
    id: "japclub",
    title: "Japanese Club Website",
    description:
      "Developed and launched the event website with Razorpay integration, supporting 2,500+ registrations.",
    icon: "🌸",
    link: "https://www.hnmvol2.com/",
  },
  {
    id: "codeforces",
    title: "Codeforces Specialist",
    description:
      "Max rating 1426 | Specialist | Highest rank 1749 in Round 174.",
    icon: "⚡",
    link: "https://codeforces.com/profile/manishbarath",
  },
  {
    id: "mentor",
    title: "Mentored 140 Juniors",
    description:
      "Taught core Data Structures, Algorithms, and System Design for technical placements.",
    icon: "🎓",
  },
];

export const PUBLICATIONS = [
  {
    title:
      "Comparative Advances in Financial Sentiment Analysis: A Review of BERT, FinBERT, and Large Language Models",
    venue: "IEEE Xplore",
    link: "https://ieeexplore.ieee.org/document/10914764",
  },
];

export const TECH_CHIPS = [
  "C/C++",
  "C#",
  "Python",
  "JavaScript",
  "TypeScript",
  ".NET",
  "Next.js",
  "Express.js",
  "RemixJS",
  "React Native",
  "React",
  "Node.js",
  "Git/GitHub",
  "Linux",
  "Firebase",
  "Supabase",
  "Azure",
  "SQL",
  "PostgreSQL",
  "MongoDB",
  "Sequelize",
  "TypeGraphQL",
  "GraphQL",
  "DSA",
  "OOP",
  "COA & OS",
  "Gen-AI",
  "System Design",
  "Agentic AI",
  "Agentic AI Evaluation",
];
