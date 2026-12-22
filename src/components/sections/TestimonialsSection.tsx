import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassCard } from "@/components/ui/GlassCard";
import { TESTIMONIALS } from "@/data/profile-data";
import { fadeUp, staggerContainer, viewportOnce } from "@/animations/variants";

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="relative py-24 md:py-32">
      <div className="section-container">
        <SectionHeading
          eyebrow="Testimonials"
          title="What my client says"
        />

        <motion.div
          variants={staggerContainer()}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="grid max-w-2xl gap-6"
        >
          {TESTIMONIALS.map((t) => (
            <motion.figure key={t.id} variants={fadeUp}>
              <GlassCard hover={false} className="h-full">
                <Quote size={22} aria-hidden="true" className="text-[var(--color-electric)]" />
                <blockquote className="mt-4 text-lg leading-relaxed">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-5">
                  <p className="text-sm font-medium">{t.name}</p>
                  <p className="text-xs text-[var(--color-muted)]">{t.role}</p>
                  <p className="text-xs text-[var(--color-muted)]">Translated from Hindi</p>
                </figcaption>
              </GlassCard>
            </motion.figure>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
