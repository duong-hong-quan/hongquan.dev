import {
  Brain,
  BrainCircuit,
  Briefcase,
  Cloud,
  Code2,
  Database,
  FileSearch,
  HardDrive,
  Layout,
  Leaf,
  Lightbulb,
  Network,
  Package,
  Rocket,
  Target,
  Terminal,
  TrendingUp,
  Users,
  Users2,
  GitBranch,
  Workflow,
  type LucideIcon,
} from "lucide-react";

export const PROFILE = {
  name: "Dương Hồng Quân",
  badge: "CellphoneS Engineering",
  availability: "Available for new projects",
  roles: [
    "Senior Solutions Engineer @ CellphoneS",
    "AI & Machine Learning Engineer",
    "ERP & Distributed Systems Architect",
  ],
  summary:
    "Senior Solutions Engineer at CellphoneS specializing in enterprise ERP architectures, scalable back-end systems, and production-ready AI/RAG integrations.",
  tagline: "Together for a better life",
  subtitle: "Senior ERP · Master AI Software Eng.",
  location: "Ho Chi Minh, Viet Nam",
  email: "hongquan.contact@gmail.com",
  phone: "0366 967 857",
  phoneHref: "tel:0366967857",
  footerTitle: "Senior Solutions Engineer · CellphoneS",
};

export const NAV_ITEMS = [
  { label: "Overview", href: "#hero" },
  { label: "Values & Stack", href: "#about-stack" },
  { label: "Roadmap", href: "#career-split" },
  { label: "Projects", href: "#projects" },
];

export const HERO_STATS: {
  icon: LucideIcon;
  value: number;
  suffix?: string;
  title: string;
  caption: string;
}[] = [
  { icon: Briefcase, value: 4, title: "Years Experience", caption: "Backend · ERP · AI Systems" },
  { icon: Rocket, value: 35, title: "Projects Completed", caption: "Healthcare · Retail · SaaS" },
  { icon: Users, value: 15, suffix: "-20", title: "Team Members Led", caption: "Cross-functional Engineering" },
];

export const MARQUEE_ITEMS = [
  "Python · Deep Learning",
  ".NET Core · C#",
  "Next.js · React",
  "Nest.js · Node.js",
  "PostgreSQL · Redis",
  "Docker · CI/CD",
  "TypeScript · Tailwind",
];

export const CORE_VALUES: { icon: LucideIcon; title: string; description: string }[] = [
  {
    icon: Target,
    title: "Quality First",
    description:
      "Clean architecture and maintainable code over quick fixes. Every line serves a purpose.",
  },
  {
    icon: Users2,
    title: "Team Growth",
    description:
      "Building strong teams through mentorship, code reviews, and collective knowledge sharing.",
  },
  {
    icon: TrendingUp,
    title: "Continuous Learning",
    description:
      "Staying current with AI, LLM/RAG architectures, cloud infrastructure, and modern practices.",
  },
  {
    icon: Lightbulb,
    title: "Problem Solving",
    description:
      "Systematic execution: understand the domain bottleneck, design resilient systems, iterate, and ship.",
  },
];

export type SkillCategory = "frontend" | "backend" | "data";

export const SKILL_FILTERS: { key: "all" | SkillCategory; label: string }[] = [
  { key: "all", label: "All" },
  { key: "backend", label: "Backend & AI" },
  { key: "frontend", label: "Frontend" },
  { key: "data", label: "Data & Ops" },
];

export const SKILLS: {
  label: string;
  category: SkillCategory;
  icon?: LucideIcon;
  badge?: string;
  badgeStyle?: "soft" | "inverse";
}[] = [
  { label: "Javascript", category: "frontend", badge: "JS", badgeStyle: "soft" },
  { label: "Typescript", category: "frontend", badge: "TS", badgeStyle: "soft" },
  { label: "React", category: "frontend", icon: Package },
  { label: "Next.js", category: "frontend", badge: "N", badgeStyle: "inverse" },
  { label: "Node.js", category: "backend", icon: Terminal },
  { label: "Nest.js", category: "backend", icon: Network },
  { label: ".NET Core", category: "backend", badge: "C#", badgeStyle: "soft" },
  { label: "Python AI", category: "backend", icon: Brain },
  { label: "PostgreSQL", category: "data", icon: Database },
  { label: "MySQL", category: "data", icon: HardDrive },
  { label: "MongoDB", category: "data", icon: Leaf },
  { label: "Docker", category: "data", icon: Package },
  { label: "CI/CD", category: "data", icon: Workflow },
  { label: "Azure", category: "data", icon: Cloud },
  { label: "Git", category: "data", icon: GitBranch },
  { label: "Redis", category: "data", icon: Database },
];

export type CareerItem = {
  role: string;
  meta: string;
  current?: boolean;
  era: string;
  date: string;
  title: string;
  desc: string;
  tags: string[];
};

export const CAREER: CareerItem[] = [
  {
    role: "Senior Solutions Engineer",
    meta: "Nov 2026 - Now · CellphoneS",
    current: true,
    era: "CellphoneS · Full-time · On-site",
    date: "Nov 2026 - Present",
    title: "Senior Solutions Engineer",
    desc: "Architecting enterprise ERP workflows and integrating machine learning, deep learning and LLM/RAG pipelines into production retail operations at CellphoneS, while pursuing a Master's in AI-oriented Software Engineering at FSB.",
    tags: ["Machine Learning", "Deep Learning", "ERP Architecture", "LLM & RAG"],
  },
  {
    role: "Project Manager",
    meta: "Jan 2026 - Oct 2026 · TGL Solutions",
    era: "TGL Solutions · On-site",
    date: "Jan 2026 - Oct 2026",
    title: "Project Manager",
    desc: "Led cross-functional engineering squads at TGL Solutions: project planning, delivery management and team mentoring across enterprise software projects.",
    tags: ["Project Management", "Project Planning", "Team Leadership"],
  },
  {
    role: "Middle Software Engineer",
    meta: "Jul 2025 - Jan 2026 · TGL Solutions",
    era: "TGL Solutions · Full-time",
    date: "Jul 2025 - Jan 2026",
    title: "Middle Software Engineer",
    desc: "Owned backend architecture decisions, performance optimization and code quality on ASP.NET applications, and mentored junior developers across deliveries.",
    tags: ["ASP.NET", "ASP.NET MVC", "Code Reviews"],
  },
  {
    role: "Junior Software Engineer",
    meta: "Mar 2025 - Jul 2025 · TGL Solutions",
    era: "TGL Solutions · Hybrid",
    date: "Mar 2025 - Jul 2025",
    title: "Junior Software Engineer",
    desc: "Joined TGL Solutions to build enterprise web applications, bridging backend business logic with front-end interfaces.",
    tags: [".NET Core", "SQL Server", "Docker"],
  },
  {
    role: "Junior Software Engineer",
    meta: "Jul 2023 - Feb 2025 · YAS",
    era: "YAS · Full-time · Hybrid",
    date: "Jul 2023 - Feb 2025",
    title: "Junior Software Engineer",
    desc: "Developed and maintained web applications using Next.js and NestJS, collaborating with cross-functional teams to design and implement new features.",
    tags: ["Next.js", "NestJS", "Software Infrastructure"],
  },
  {
    role: "Fresher .NET Developer",
    meta: "Sep 2022 - Dec 2023 · FPT Software",
    era: "FPT Software · Full-time · On-site",
    date: "Sep 2022 - Dec 2023",
    title: "Fresher .NET Developer",
    desc: "Started at FPT Software on large-scale outsourced solutions, building a foundation in .NET, relational databases and clean backend patterns.",
    tags: ["ASP.NET MVC", "React.js", "C#"],
  },
  {
    role: "Junior Dotnet Developer",
    meta: "Sep 2022 - Dec 2023 · FPT Software",
    era: "FPT Software · Full-time",
    date: "Sep 2022 - Dec 2023",
    title: "Junior Dotnet Developer",
    desc: "Implemented business logic and data access layers (C#, ASP.NET Core, Entity Framework) for large-scale outsourced solutions, collaborating with business analysts and QA.",
    tags: ["C#", "ASP.NET Core", "Entity Framework"],
  },
];

export const LIFECYCLE: { icon: LucideIcon; title: string; description: string }[] = [
  { icon: FileSearch, title: "Discovery", description: "Aligning business goals and technical roadmap." },
  { icon: Layout, title: "Architecture", description: "Scalable microservices and database design." },
  { icon: Code2, title: "Leadership", description: "Clean code reviews and backend optimization." },
  { icon: BrainCircuit, title: "AI Integration", description: "Deep learning, RAG, and LLM production pipelines." },
  { icon: Cloud, title: "Deployment", description: "Dockerized CI/CD and reliable cloud operations." },
];

const PROJECTS_URL =
  "https://www.linkedin.com/in/hongquan0312/details/projects/?profileId=ACoAADljNNEBPzhdxM7xUaJwTyag5ElV03p2aSk";

export const FEATURED_PROJECTS = {
  primary: {
    title: "COVID-19 & Pneumonia Detection System",
    badge: "95%+ Accuracy",
    image: "/images/covid.jpg",
    imageAlt: "COVID-19 and Pneumonia Detection System architecture",
    url: PROJECTS_URL,
    description:
      "AI-driven healthcare solution for rapid screening and diagnosis of respiratory diseases using chest X-ray images. Achieved 95%+ accuracy with sub-second inference time. Multi-platform support (Web, Mobile, API) with microservices architecture.",
    tags: ["Python", "Deep Learning", "CNN", ".NET Core", "Next.js", "React Native", "SQL Server", "Redis"],
  },
  secondary: {
    kicker: "Banking · Deep Learning",
    title: "AI-powered Signature Detection for Banking",
    image: "/images/sig.jpg",
    imageAlt: "AI-powered signature detection for banking",
    url: PROJECTS_URL,
    description:
      "Deep Learning solution for signature verification in financial transactions. Features two AI models (Simple & Enhanced) for different use cases. Built with a configurable AI Core Server ready for production deployment.",
    tags: ["Python", "Deep Learning", "CNN", "Flask", "ASP.NET", "Next.js", "Docker"],
  },
};

export const SOCIALS = [
  { label: "GitHub", href: "https://github.com/duong-hong-quan" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/hongquan0312/" },
];
