import type { Project } from "@/types";

export const PROJECTS: Project[] = [
  {
    id: "seema-enterprises",
    title: "Seema Enterprises",
    tagline:
      "A client e-commerce catalogue with WhatsApp ordering and a self-managed admin area — built and handed over as a freelancer.",
    category: "Client Work",
    image: "/projects/seema-enterprises.jpg",
    problem:
      "Seema Enterprises sells electronics, home and fashion products at wholesale prices and needed an online storefront where customers can browse the catalogue and place orders through WhatsApp, which is how their buyers already prefer to talk — plus a way for the owner to manage products without calling a developer for every change.",
    solution:
      "Designed and built the storefront end to end under my studio, Dodo: a product catalogue with category browsing, search by product name or code, cart and wishlist, and one-tap WhatsApp ordering for retail and bulk enquiries, backed by Supabase with an admin sign-in so the client manages products herself. The site was handed over to the client, and I continue to make changes to it as she asks.",
    features: [
      "WhatsApp-first ordering — customers can send an order or a bulk/wholesale enquiry straight from the site, matching how the business already takes orders.",
      "Catalogue built for browsing — shop categories, New Arrivals and Deals pages, and search that works on product names and product codes.",
      "Admin sign-in for the owner to manage the catalogue herself, with ongoing changes handled by me after handover.",
    ],
    techStack: ["Next.js", "React", "Supabase"],
    demo: "https://seemaenterprises.net/",
    featured: true,
  },
  {
    id: "internship-tracker",
    title: "Internship Application Tracker",
    tagline:
      "A full-stack Java dashboard that replaces the notes-app chaos of job hunting.",
    category: "Full-Stack",
    image: "/projects/Internship_Tracker.png",
    problem:
      "Tracking internship applications gets messy fast — dozens of companies, different statuses (Applied, OA, Interview, Offer, Rejected), and deadlines to follow up on. Doing this in a notes app or scattered messages means things get missed.",
    solution:
      "Built a REST API from scratch in core Java using com.sun.net.httpserver — no external framework — with full CRUD against a MySQL database via JDBC, paired with a responsive HTML/CSS/JS front end consuming it through the Fetch API. Database credentials are externalized via environment variables instead of being hardcoded.",
    features: [
      "Automatic overdue follow-up detection — flags applications where the follow-up date has passed and the status is still active, turning stored data into an action prompt rather than a static record.",
      "Live funnel analytics — calculates real interview and offer conversion rates on the fly instead of just listing raw counts.",
    ],
    techStack: [
      "HTML",
      "CSS",
      "JavaScript",
      "Java",
      "JDBC",
      "MySQL",
      "Git/GitHub",
    ],
    github: "https://github.com/Dhruv481821/internship-tracker",
    featured: true,
  },
  {
    id: "mental-health-tracker",
    title: "Mental Health Tracker",
    tagline:
      "Pattern recognition for mood and habits, not just a digital diary.",
    category: "Full-Stack",
    image: "/projects/Teen_Mood_Tracker.png",
    problem:
      "Many people experience stress, anxiety, burnout, or mood swings but fail to recognize patterns because they don't consistently track their emotional state.",
    solution:
      "Built a tracker focused on pattern recognition rather than simple journaling — recording daily mood and correlating it against habits like sleep, water intake, meditation, and exercise to surface trends the user wouldn't otherwise notice.",
    features: [
      "Mood analytics dashboard — visual graphs showing emotional trends across weeks and months.",
      "Smart habit tracking — logs sleep, water intake, meditation, and exercise alongside mood to reveal correlations, plus streak tracking to reinforce consistency.",
    ],
    techStack: ["HTML", "CSS", "JavaScript", "Data Visualization"],
    github: "https://github.com/Dhruv481821/Teen_Mood_Tracker",
    featured: true,
  },
  {
    id: "skill-forge-ai",
    title: "Skill Forge AI",
    tagline:
      "A structured, portfolio-driven alternative to scattered tutorial-hopping.",
    category: "Full-Stack",
    image: "/projects/Skill_Forge.png",
    problem:
      "Students often learn through scattered resources — YouTube, courses, blogs, notes — without a structured roadmap, which makes it hard to measure progress or stay motivated.",
    solution:
      "Combined learning management, progress tracking, and project organization into a single dashboard, aligning with how the industry actually evaluates skill — through built projects, not consumed tutorials.",
    features: [
      "Personalized learning roadmap — users create custom paths with milestones and deadlines.",
      "Progress and achievement dashboard — surfaces completed topics, skill percentages, badges, and project progress in one place.",
    ],
    techStack: ["HTML", "CSS", "JavaScript", "React"],
    github: "https://github.com/Dhruv481821/SkillForge-AI",
    featured: true,
  },
  {
    id: "devtrack-ai",
    title: "DevTrack AI",
    tagline:
      "An AI-powered developer operating system — in active early-stage development.",
    category: "Full-Stack",
    image: "/projects/devtrack-ai.jpg",
    problem:
      "Developers preparing for interviews or growing a career manage their code (GitHub), DSA practice (LeetCode/spreadsheets), notes, resume, and job applications as five disconnected tools that don't talk to each other — so a question like \"am I actually ready for this job?\" has no single source of truth to answer it from.",
    solution:
      "Designing a system that correlates signal across those tools rather than just chatting about them in isolation — e.g. surfacing that a resume claims backend strength while 90 days of practice history are almost entirely frontend-tagged. The project ships with its complete pre-implementation engineering blueprint (20 documents: PRD, system architecture, database design, API spec, security threat model, AI architecture) written and self-reviewed before application code, kept in sync as it's built. Status: Phase 0 (Foundation) — in progress, no phase complete yet, tracked openly in the repo's roadmap doc rather than presented as finished.",
    features: [
      "Modular monolith with enforced module boundaries — cross-module coupling (e.g. Calendar needing Job Tracker data) goes through an in-process domain event bus instead of direct cross-module calls.",
      "AI agents are architecturally constrained to read-only, bounding the blast radius of prompt injection by design rather than by best-effort filtering alone.",
    ],
    techStack: [
      "React 19",
      "TypeScript",
      "Tailwind CSS",
      "Java 21",
      "Spring Boot 3",
      "PostgreSQL",
      "Redis",
      "Google Gemini",
    ],
    github: "https://github.com/Dhruv481821/DEVTRACK-AI",
    featured: true,
  },
  {
    id: "ultron",
    title: "ULTRON",
    tagline:
      "A personal AI assistant that plans, organizes, researches, and automates in one interface.",
    category: "AI Tool",
    image: "/projects/ultron.jpg",
    problem:
      "Getting real help from AI day-to-day usually means bouncing between separate chat, task, calendar, and automation tools — none of them sharing context with each other.",
    solution:
      "Built a single assistant interface combining chat, task and calendar management, notes, a knowledge base, and automations, with the assistant able to invoke web search, code execution, file handling, and memory directly inside a conversation instead of requiring separate tools.",
    features: [
      "Unified quick-tool actions (search, summarize, generate, code, analyze, automate) available directly from the assistant's home view.",
      "Tracks its own multi-project context (this portfolio, DevTrack AI, and others) alongside personal tasks in one dashboard.",
    ],
    techStack: [],
    featured: true,
  },
  {
    id: "ssl-monitor",
    title: "SSL Monitor",
    tagline:
      "Know before certificates fail — a monitoring service with a dashboard, API, worker, and an MCP server for AI agents.",
    category: "Full-Stack",
    image: "/projects/ssl-monitor.jpg",
    problem:
      "Expired TLS certificates take production sites down with no warning, and tracking renewal dates across more than a handful of domains in a spreadsheet or calendar reminder doesn't scale.",
    solution:
      "Built as a shared domain/SSL core used identically by a REST API, an authenticated web dashboard, an independent background monitoring worker, and an authenticated MCP server — so the same validated certificate-checking logic runs whether a human is looking at the dashboard or an AI agent is querying it through MCP, with no duplicated business logic between interfaces. In active development (roughly 70% through the planned roadmap): the authenticated dashboard, check history, alerting, and the nine-tool MCP surface are built; production deployment is the next phase.",
    features: [
      "Security-first domain core — SSRF-safe DNS resolution and TLS inspection, Argon2id password hashing, and short-lived JWTs, applied the same way across every interface rather than per-endpoint.",
      "An authenticated MCP server (nine tools) lets AI agents query certificate status and alerts directly, with per-user scoped API keys instead of one shared key.",
      "An interactive 3D Earth visualization on the dashboard, with a reduced-motion mode and a WebGL fallback for accessibility.",
    ],
    techStack: ["React", "Vite", "TypeScript", "Node.js", "Fastify", "PostgreSQL", "MCP SDK"],
    github: "https://github.com/Dhruv481821/SSL-Monitor",
    featured: true,
  },
  {
    id: "dodo-agency",
    title: "Dodo — Independent Web Studio",
    tagline:
      "My freelance studio: websites, apps and software built directly for small-business clients.",
    category: "Web Studio",
    image: "/projects/dodo-agency.jpg",
    problem:
      "Small businesses that want a real website or web app usually have to choose between expensive agencies and freelancers who disappear after the first draft, with no direct line to the person actually building the product.",
    solution:
      "Started Dodo as a one-person studio to offer custom websites, apps, and software directly to clients — design, build, and ongoing maintenance handled by me, with direct contact and quotes scoped to what the client actually needs rather than a fixed package. The studio site itself is a real production app: inquiries are validated server-side and saved to a Supabase/Postgres database (rate-limited, with a honeypot field and same-origin checks), and the Work section only shows real screenshots of real projects — no invented clients, testimonials, or stats.",
    features: [
      "Server-validated inquiry form backed by Supabase/Postgres, with per-IP rate limiting and spam protection — not a fake 'message sent' confirmation.",
      "Brand, contact details, and social links are fully configurable through environment variables, so the same codebase can be re-themed for a different studio name without code changes.",
      "WhatsApp and email contact options open with a prefilled draft message rather than silently submitting anything on the visitor's behalf.",
    ],
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase", "PostgreSQL", "Vercel"],
    demo: "https://dodo-agency-website.vercel.app",
    featured: true,
  },
];