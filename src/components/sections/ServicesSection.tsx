import { motion } from "framer-motion";
import { Component, Layout, Plug, Server, Smartphone, Zap } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassCard } from "@/components/ui/GlassCard";
import { SERVICES } from "@/data/profile-data";
import { PROFILE } from "@/constants/profile";
import { fadeUp, staggerContainer, viewportOnce } from "@/animations/variants";

const ICONS: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  layout: Layout,
  component: Component,
  plug: Plug,
  server: Server,
  smartphone: Smartphone,
  zap: Zap,
};

export function ServicesSection() {
  return (
    <section id="services" className="relative py-24 md:py-32">
      <div className="section-container">
        <SectionHeading
          eyebrow="Services"
          title="What I can help you build"
          description="Through Dodo, my freelance studio, I build websites, web apps, and AI automations for small businesses, from first draft to deployment and ongoing changes."
        />

        <motion.div
          variants={staggerContainer()}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {SERVICES.map((service) => {
            const Icon = ICONS[service.icon] ?? Layout;
            return (
              <motion.div key={service.id} variants={fadeUp}>
                <GlassCard className="h-full">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[var(--color-electric)]/20 to-[var(--color-purple)]/20">
                    <Icon size={20} className="text-[var(--color-cyan)]" />
                  </span>
                  <h3 className="mt-4 font-medium">{service.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--color-muted)]">
                    {service.description}
                  </p>
                </GlassCard>
              </motion.div>
            );
          })}
        </motion.div>

        <div className="mt-12 flex flex-col items-center gap-4 text-center">
          <p className="text-[var(--color-muted)]">
            Have a business that needs a website or app? Tell me what you need and I'll reply with a scoped quote.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href={`https://wa.me/918307555327?text=${encodeURIComponent("Hi Dhruv, I'd like a website/app built. Can we talk?")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[var(--color-electric)] to-[var(--color-purple)] px-6 py-3 text-sm font-medium text-[var(--color-on-accent)] transition-opacity hover:opacity-90"
            >
              Chat on WhatsApp
            </a>
            <a
              href={`mailto:${PROFILE.email}?subject=${encodeURIComponent("Project enquiry")}`}
              className="inline-flex items-center gap-2 rounded-full glass px-6 py-3 text-sm font-medium"
            >
              Email me
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
