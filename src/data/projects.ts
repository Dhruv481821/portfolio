import type { Project } from "@/types";

export const PROJECTS: Project[] = [
  {
    id: "ultron",
    title: "ULTRON",
    tagline:
      "A local-first AI agent platform where every action passes a policy gateway, an approval step, and a tamper-evident audit log.",
    category: "AI Tool",
    image: "/projects/ultron.jpg",
    problem:
      "Most AI agents can run shell commands, send email, or write files with nothing between the model's decision and the action — and no trustworthy record of what actually happened.",
    solution:
      "Built a fail-closed policy gateway that sorts every tool into four risk tiers, from read-only to blocked. High-risk actions such as shell commands, email, and file writes need a single-use approval token from the owner. Every action is written to an append-only SQLite audit log protected by triggers and an HMAC-SHA256 hash chain, with a standalone CLI verifier that detects any edited record.",
    features: [
      "Fail-closed security model: loopback-only API, per-install token auth, schema validation on every tool call, and an emergency kill switch.",
      "A TypeScript monorepo of 60K+ lines (Fastify API, React 19 web app, shared Zod contracts) with Gmail and Calendar integrations and scheduled automation.",
      "LLM adapters for Ollama, Gemini, Claude, and OpenAI; 1,000+ automated tests and 37 architecture decision records (ADRs).",
    ],
    techStack: ["TypeScript", "Node.js", "Fastify", "React 19", "SQLite", "Zod", "Vitest"],
    github: "https://github.com/Dhruv481821/ultron",
    featured: true,
  },
  {
    id: "foxpet-ai",
    title: "FoxPet AI",
    tagline:
      "A Windows desktop focus companion: an animated fox that understands your screen and reviews your day.",
    category: "AI Tool",
    image: "/projects/foxpet-ai.jpg",
    problem:
      "Manual timers and habit trackers only work if you remember to use them, so most people stop within a week and never learn where their focus time actually goes.",
    solution:
      "Built an always-on-top desktop app that captures the screen every 5 seconds, classifies the activity (coding, study, browsing and more) with Gemini Vision, and turns it into a daily AI summary, a goal scorecard, and a weekly report. Privacy is part of the design: capture is skipped for sensitive window titles, and screenshots sit in one isolated folder that is wiped after the daily summary. Packaged with an installer, auto-start, and a standalone .exe, plus a product website with download and pricing pages.",
    features: [
      "Zero-effort tracking: activity is classified automatically every 5 seconds, with focus analytics, a 10 PM voice summary, and Pomodoro-style deep-work sessions.",
      "Privacy safeguards: automatic capture skip for sensitive windows, an isolated screenshot vault cleaned after each summary, and an offline voice fallback.",
      "Unit-tested storage, scheduler, tracker, and vault modules.",
    ],
    techStack: ["Python", "PyQt6", "Gemini Vision API", "SQLite", "Next.js"],
    github: "https://github.com/Dhruv481821/ai-desktop-pet",
    demo: "https://foxdesk-ai.vercel.app",
    featured: true,
  },
  {
    id: "vibemate",
    title: "VibeMate",
    tagline:
      "A verified companionship booking marketplace with KYC review, OTP check-in, and SOS alerts.",
    category: "Full-Stack",
    image: "/projects/vibemate.jpg",
    problem:
      "Meeting a stranger for company in public carries real trust and safety risks, and most booking apps leave identity checks and emergencies to chance.",
    solution:
      "Built a full-stack marketplace in which companions submit KYC for admin review, bookings are confirmed with an OTP check-in, chat is masked inside the app, and either side can raise an SOS alert. Access is role-based for guest, companion, and admin. Payments use a Razorpay webhook that verifies the HMAC-SHA256 signature with a timing-safe comparison.",
    features: [
      "17 REST API routes covering Google OAuth sign-in, KYC submission and review, bookings, masked chat, SOS alerts, and reviews.",
      "Security basics done properly: sliding-window rate limiting, server-side validation of booking inputs, and role-based access control.",
      "A relational schema for users, companion profiles, KYC, bookings, chat, and SOS, with an automated smoke-test script.",
    ],
    techStack: ["Next.js 16", "React 19", "TypeScript", "PostgreSQL (Neon)", "Razorpay"],
    github: "https://github.com/Dhruv481821/vibemate",
    demo: "https://vibemate-lemon.vercel.app",
    featured: true,
  },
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
    id: "dresher",
    title: "Dresher",
    tagline:
      "An AI wardrobe stylist: scan your clothes, get outfit combinations by occasion, and plan what to pack for a trip.",
    category: "AI Tool",
    image: "/projects/dresher.jpg",
    problem:
      "Most people own plenty of clothes and still stand in front of the wardrobe with nothing to wear, and packing for a trip means guessing which pieces work together.",
    solution:
      "Built a styling app where you photograph a garment and the app removes the background, estimates its colour, and builds a digital wardrobe. Outfit matching ranks combinations by occasion and penalises clashing accent colours, with a trip planner, a \"Should I Buy This?\" check, and weather-aware suggestions. Privacy is a design choice: wardrobe photos and tags stay in the browser's IndexedDB, optional local profiles encrypt records with a password, and the hosted build runs the vision models in the browser through ONNX Runtime Web so no photo is uploaded.",
    features: [
      "AI Scan: background removal and CLIP-based scoring of labels and occasions, running on-device instead of on a server.",
      "Outfit engine with Women and Men wardrobes, occasion filters, shuffle, and saved looks with a travel checklist.",
      "Local-first storage with optional password-encrypted profiles; includes an Android shell and automated tests.",
    ],
    techStack: ["React 19", "Vite", "ONNX Runtime Web", "IndexedDB", "Python"],
    demo: "https://dresher.vercel.app",
    featured: true,
  },
  {
    id: "bite-and-reel",
    title: "Bite & Reel",
    tagline:
      "Decide what to cook tonight from your pantry, then pick a movie to match the mood.",
    category: "Full-Stack",
    image: "/projects/bite-and-reel.jpg",
    problem:
      "Dinner and movie night are usually two separate decisions made on two different apps, and the first one starts with the question of what is actually in the kitchen.",
    solution:
      "Built a web app that turns the ingredients you have into recipe picks and pairs the evening with a movie. The catalogue has hand-edited one-serving recipes with time estimates, a pantry view, and a movie-night section using JustWatch India availability data. Guests can use everything without signing up; signed-in profiles are stored in private Vercel Blob storage behind a Vercel Node.js function, with optional Google sign-in, owner and Sub Admin roles, and one active session per account.",
    features: [
      "Pantry-aware discovery with filters such as under 20 minutes, comfort, spicy, and light, plus search by recipe or ingredient.",
      "Account system with role-based access, single active session per account, revision checks on saves, and rate limiting.",
      "Automated tests for identity, storage, recipe, and kitchen logic; the README documents the limits of the current beta and what to migrate before scaling.",
    ],
    techStack: ["React", "Node.js", "Vercel Functions", "Vercel Blob", "Google Sign-In"],
    demo: "https://bite-and-reel.vercel.app",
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