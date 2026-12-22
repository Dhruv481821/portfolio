import type { Skill } from "@/types";

export const SKILLS: Skill[] = [
  // Frontend
  { name: "HTML", icon: "html5", level: 90, years: 3, category: "Frontend" },
  { name: "CSS", icon: "css3", level: 85, years: 3, category: "Frontend" },
  { name: "JavaScript", icon: "javascript", level: 82, years: 3, category: "Frontend" },
  { name: "React", icon: "react", level: 75, years: 1, category: "Frontend" },
  { name: "TypeScript", icon: "typescript", level: 72, years: 1, category: "Frontend" },
  { name: "Next.js", icon: "nextjs", level: 70, years: 1, category: "Frontend" },
  { name: "Tailwind CSS", icon: "tailwind", level: 78, years: 1, category: "Frontend" },

  // Backend
  { name: "Java (Core)", icon: "java", level: 78, years: 2, category: "Backend" },
  { name: "REST API Design", icon: "api", level: 72, years: 1, category: "Backend" },
  { name: "JDBC", icon: "database", level: 68, years: 1, category: "Backend" },
  { name: "Node.js & Fastify", icon: "nodejs", level: 70, years: 1, category: "Backend" },

  // Languages
  { name: "Java", icon: "java", level: 80, years: 2, category: "Languages" },
  { name: "C++", icon: "cpp", level: 65, years: 2, category: "Languages" },
  { name: "TypeScript", icon: "typescript", level: 72, years: 1, category: "Languages" },
  { name: "Python", icon: "python", level: 62, years: 1, category: "Languages" },
  { name: "JavaScript", icon: "javascript", level: 80, years: 3, category: "Languages" },

  // Databases
  { name: "MySQL", icon: "mysql", level: 75, years: 2, category: "Databases" },
  { name: "PostgreSQL", icon: "postgresql", level: 68, years: 1, category: "Databases" },
  { name: "Supabase", icon: "supabase", level: 65, years: 1, category: "Databases" },
  { name: "SQLite", icon: "sqlite", level: 65, years: 1, category: "Databases" },

  // Tools
  { name: "Git & GitHub", icon: "git", level: 82, years: 2, category: "Tools" },
  { name: "Docker", icon: "docker", level: 55, years: 1, category: "Tools" },
  { name: "Vercel", icon: "vercel", level: 75, years: 1, category: "Tools" },
  { name: "Jira & Agile", icon: "jira", level: 60, years: 1, category: "Tools" },
  { name: "Figma", icon: "figma", level: 60, years: 1, category: "Tools" },
  { name: "Canva", icon: "canva", level: 70, years: 2, category: "Tools" },
  { name: "Jupyter Notebook", icon: "jupyter", level: 55, years: 1, category: "Tools" },
  { name: "Anaconda", icon: "anaconda", level: 50, years: 1, category: "Tools" },

  // AI Tools
  { name: "Claude", icon: "claude", level: 85, years: 1, category: "AI Tools" },
  { name: "ChatGPT", icon: "chatgpt", level: 80, years: 1, category: "AI Tools" },
  { name: "GitHub Copilot", icon: "copilot", level: 75, years: 1, category: "AI Tools" },
  { name: "OpenAI Codex", icon: "codex", level: 60, years: 1, category: "AI Tools" },
  { name: "Ollama", icon: "ollama", level: 55, years: 1, category: "AI Tools" },
  { name: "n8n", icon: "n8n", level: 50, years: 1, category: "AI Tools" },
];