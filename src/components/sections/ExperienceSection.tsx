import { motion } from "framer-motion";
import { Briefcase, Code2, ExternalLink, Trophy, Users } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassCard } from "@/components/ui/GlassCard";
import { ACHIEVEMENTS } from "@/data/profile-data";
import { PROJECTS } from "@/data/projects";
import { fadeUp, staggerContainer, viewportOnce } from "@/animations/variants";

const MILESTONES: {
  icon: typeof Code2;
  title: string;
  org: string;
  date: string;
  detail: string;
  fileUrl?: string;
}[] = [
  {
    icon: Briefcase,
    title: "Freelance Web Developer",
    org: "Dodo Web Studio (self-employed)",
    date: "Jan 2026 – Present",
    detail:
      "Built and handed over the online catalogue for Seema Enterprises, a wholesale business, with WhatsApp ordering and an admin area, and I keep making changes as the client asks.",
  },
  {
    icon: Code2,
    title: "Self-directed project building",
    org: "Independent",
    date: "Ongoing",
    detail: `Shipped ${PROJECTS.length} projects from scratch, from a security-first AI agent platform (ULTRON) to a Windows AI desktop app and a verified booking marketplace, applying DBMS, API design, and testing in real software.`,
  },
  ...ACHIEVEMENTS.map((a) => ({
    icon: Trophy,
    title: a.title,
    org: a.org,
    date: a.date,
    detail: a.detail,
    fileUrl: a.fileUrl,
  })),
  {
    icon: Users,
    title: "Open to Software Developer & AI Automation roles",
    org: "Currently searching",
    date: "Now",
    detail:
      "Looking for a fresher role in software or web development, or AI automation, where I can contribute to production code alongside an engineering team.",
  },
];

export function ExperienceSection() {
  return (
    <section id="experience" className="relative py-24 md:py-32">
      <div className="section-container">
        <SectionHeading
          eyebrow="Experience"
          title="Client work, shipped products, and a clear target"
          description="Freelance client work, projects I built end to end, and a hackathon, as I look for my first full-time developer role."
        />

        <motion.div
          variants={staggerContainer()}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="grid gap-6 md:grid-cols-2"
        >
          {MILESTONES.map((m) => (
            <motion.div key={m.title} variants={fadeUp}>
              <GlassCard className="h-full">
                <m.icon size={22} className="text-[var(--color-cyan)]" />
                <h3 className="mt-4 font-medium leading-snug">{m.title}</h3>
                <p className="mt-1 text-xs font-mono text-[var(--color-muted)]">
                  {m.org} · {m.date}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[var(--color-muted)]">
                  {m.detail}
                </p>
                {m.fileUrl && (
                  <a
                    href={m.fileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-[var(--color-cyan)] hover:underline"
                  >
                    View certificate
                    <ExternalLink size={14} aria-hidden="true" />
                  </a>
                )}
              </GlassCard>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
