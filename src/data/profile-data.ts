import type {
  Achievement,
  BlogPost,
  Certificate,
  CodingProfile,
  EducationItem,
  Service,
  Testimonial,
} from "@/types";
import { PROJECTS } from "@/data/projects";

export const EDUCATION: EducationItem[] = [
  {
    id: "bca",
    degree: "Bachelor of Computer Applications (BCA)",
    institution: "International Institute of Technology and Management, Murthal, Haryana",
    duration: "2024 – 2027 (Expected) · Currently in 3rd Year",
    detail: "CGPA: 7.5 / 10",
    coursework: ["DBMS", "Operating Systems", "Data Structures", "Java", "Web Development"],
  },
  {
    id: "senior-secondary",
    degree: "Senior Secondary (Class XII)",
    institution: "Higher Secondary Education",
    duration: "Completed 2021",
    detail: "Percentage: 70%",
    coursework: [],
  },
];

export const CERTIFICATES: Certificate[] = [
  {
    id: "azure-ai-essentials",
    title: "Microsoft Azure AI Essentials Professional Certificate",
    issuer: "Microsoft & LinkedIn Learning",
    date: "September 2026",
    skills: ["Machine Learning", "Azure AI Studio", "Generative AI"],
    fileUrl: "/certificates/azure-ai-essentials.pdf",
  },
  {
    id: "github-copilot-for-developers",
    title: "GitHub Copilot for Software Developers",
    issuer: "Microsoft Press, LinkedIn Learning",
    date: "September 2026",
    skills: ["AI Software Development", "Software Development", "Artificial Intelligence (AI)"],
    fileUrl: "/certificates/github-copilot-for-developers.pdf",
  },
  {
    id: "generative-ai-productivity",
    title: "Build Your Generative AI Productivity Skills",
    issuer: "Microsoft & LinkedIn Learning",
    date: "August 2026",
    skills: ["AI for Business", "AI Productivity", "Generative AI"],
    fileUrl: "/certificates/generative-ai-productivity.pdf",
  },
  {
    id: "atlassian-agile-pm",
    title: "Atlassian Agile Project Management Professional Certificate",
    issuer: "LinkedIn Learning",
    date: "August 2026",
    skills: ["Jira", "Agile Methodologies", "Agile Project Management"],
    fileUrl: "/certificates/atlassian-agile-pm.pdf",
  },
  {
    id: "learning-java-11",
    title: "Learning Java 11",
    issuer: "LinkedIn Learning",
    date: "August 2026",
    skills: ["Java"],
    fileUrl: "/certificates/learning-java-11.pdf",
  },
  {
    id: "build-ai-agents-with-copilot",
    title: "Build AI Agents with GitHub Copilot",
    issuer: "Microsoft Press, LinkedIn Learning",
    date: "August 2026",
    skills: ["AI Agents", "AI Productivity", "Agentic AI Development"],
    fileUrl: "/certificates/build-ai-agents-with-copilot.pdf",
  },
  {
    id: "docker-dca-cert-prep",
    title: "Docker Certified Associate (DCA) Cert Prep",
    issuer: "LinkedIn Learning",
    date: "August 2026",
    skills: ["Networking", "Docker Products"],
    fileUrl: "/certificates/docker-dca-cert-prep.pdf",
  },
  {
    id: "git-github-bootcamp",
    title: "Git & GitHub Bootcamp",
    issuer: "LetsUpgrade, in collaboration with NSDC & ITM Edutech Training Pvt. Ltd.",
    date: "April 2026",
    skills: ["Git", "GitHub", "Version Control"],
    verifyUrl: "https://letsupgrade.in/verify",
    fileUrl: "/certificates/git-github-bootcamp.pdf",
  },
  {
    id: "be10x-ai-tools",
    title: "AI Tools Workshop",
    issuer: "be10x",
    date: "March 2026",
    skills: ["AI-Assisted Presentations", "Data Analysis", "Code Debugging"],
    fileUrl: "/certificates/be10x-ai-tools.pdf",
  },
];

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: "hackrust",
    title: "HackRust 1.0 Participant",
    org: "Deenbandhu Chhotu Ram University of Science and Technology (DCRUST), Murthal",
    date: "April 2026",
    detail: "Competed as part of Team CodeRed in a university-organized hackathon.",
    fileUrl: "/certificates/hackrust-1-0.pdf",
  },
];

export const CODING_PROFILES: CodingProfile[] = [
  {
    platform: "LeetCode",
    handle: "dhruv__321",
    url: "https://leetcode.com/u/dhruv__321/",
    icon: "leetcode",
  },
  {
    platform: "GitHub",
    handle: "Dhruv481821",
    url: "https://github.com/Dhruv481821",
    icon: "github",
  },
];

export const SERVICES: Service[] = [
  {
    id: "ai-automation",
    title: "AI Automation",
    description:
      "Workflows and agents that handle repetitive work such as replies, data entry and reports, built with n8n, LLM APIs and guardrails so a human stays in control.",
    icon: "bot",
  },
  {
    id: "business-websites",
    title: "Websites for Small Businesses",
    description:
      "Fast, mobile-friendly sites and online catalogues, with WhatsApp ordering and an admin area you can manage yourself.",
    icon: "layout",
  },
  {
    id: "web-apps",
    title: "Full-Stack Web Apps",
    description:
      "React and Next.js front ends with Node.js or Java back ends and PostgreSQL or MySQL, from schema to deployment.",
    icon: "component",
  },
  {
    id: "api-integration",
    title: "API and Database Design",
    description:
      "Clean REST APIs, validated inputs and well-modelled data, plus third-party integrations such as payments, email and Google services.",
    icon: "plug",
  },
  {
    id: "maintenance",
    title: "Changes and Ongoing Support",
    description:
      "After handover I keep making updates, fixes and new pages as your business changes.",
    icon: "smartphone",
  },
  {
    id: "perf-optimization",
    title: "Speed and Deployment",
    description:
      "Lazy loading, image optimization and Vercel deployments so pages load quickly and stay online.",
    icon: "zap",
  },
];

// Placeholder — replace once you have real testimonials from mentors, teammates, or hackathon collaborators.
export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t1",
    name: "Add a teammate or mentor",
    role: "Role · Organization",
    quote:
      "This is placeholder testimonial content. Swap in a real quote from someone you've worked with once you have one.",
    avatar: "/testimonials/placeholder-1.svg",
  },
  {
    id: "t2",
    name: "Add a hackathon collaborator",
    role: "Role · Organization",
    quote:
      "This is placeholder testimonial content. Swap in a real quote from someone you've worked with once you have one.",
    avatar: "/testimonials/placeholder-2.svg",
  },
];

// Placeholder — replace with real write-ups once published.
export const BLOG_POSTS: BlogPost[] = [
  {
    id: "b1",
    title: "Building a REST API in Core Java Without a Framework",
    excerpt:
      "Notes on wiring up com.sun.net.httpserver for a real project — what a framework normally hides, and what I learned by not using one.",
    tag: "Backend",
    readTime: "6 min read",
    date: "Coming soon",
    cover: "/blog/placeholder-1.svg",
  },
  {
    id: "b2",
    title: "What I Learned Modeling a MySQL Schema From Scratch",
    excerpt: "Working through normalization, foreign keys, and JDBC connections for the first time.",
    tag: "Databases",
    readTime: "5 min read",
    date: "Coming soon",
    cover: "/blog/placeholder-2.svg",
  },
  {
    id: "b3",
    title: "DBMS Theory vs. Building With a Real Database",
    excerpt: "Where the classroom concepts actually showed up once I had to build something that worked.",
    tag: "Learning",
    readTime: "4 min read",
    date: "Coming soon",
    cover: "/blog/placeholder-3.svg",
  },
];

export const STATS = [
  { label: "Years Learning", value: 3, suffix: "+" },
  { label: "Projects Built", value: PROJECTS.length, suffix: "" },
  { label: "Certificates", value: CERTIFICATES.length, suffix: "" },
  {
    label: "Client Projects",
    value: PROJECTS.filter((p) => p.category === "Client Work").length,
    suffix: "",
  },
];
