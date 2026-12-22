import { useMemo } from "react";
import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassCard } from "@/components/ui/GlassCard";
import { SKILLS } from "@/data/skills";
import type { Skill, SkillCategory } from "@/types";
import { fadeUp, staggerContainer, viewportOnce } from "@/animations/variants";

const CATEGORIES: SkillCategory[] = [
  "Frontend",
  "Backend",
  "Languages",
  "Databases",
  "Tools",
  "AI Tools",
];

/**
 * Groups skills by category and shows each skill once. Several skills (Java,
 * TypeScript, JavaScript) appear under two categories in the data; the first
 * category in CATEGORIES order wins so the page never repeats a chip.
 */
function groupSkills(): { category: SkillCategory; skills: Skill[] }[] {
  const seen = new Set<string>();
  return CATEGORIES.map((category) => ({
    category,
    skills: SKILLS.filter((s) => {
      if (s.category !== category || seen.has(s.name)) return false;
      seen.add(s.name);
      return true;
    }),
  })).filter((g) => g.skills.length > 0);
}

export function SkillsSection() {
  const groups = useMemo(groupSkills, []);

  return (
    <section id="skills" className="relative py-24 md:py-32">
      <div className="section-container">
        <SectionHeading
          eyebrow="Skills"
          title="Tools I reach for"
          description="Intermediate-level working knowledge, learned by shipping projects. The years show how long I have used each one."
        />

        <motion.div
          variants={staggerContainer(0.06)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="grid gap-5 md:grid-cols-2"
        >
          {groups.map(({ category, skills }) => (
            <motion.div key={category} variants={fadeUp}>
              <GlassCard hover={false} className="h-full">
                <h3 className="font-mono text-sm uppercase tracking-wide text-[var(--color-muted)]">
                  {category}
                </h3>
                <ul className="mt-5 flex flex-wrap gap-2.5">
                  {skills.map((skill) => (
                    <li
                      key={skill.name}
                      className="inline-flex items-baseline gap-2 rounded-full border border-[var(--color-border)] bg-[var(--color-surface-raised)] px-4 py-2 text-sm"
                    >
                      <span className="font-medium">{skill.name}</span>
                      <span className="font-mono text-xs text-[var(--color-muted)]">
                        {skill.years}y
                      </span>
                    </li>
                  ))}
                </ul>
              </GlassCard>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
