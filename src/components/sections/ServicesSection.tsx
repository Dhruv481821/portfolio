import { motion } from "framer-motion";
import { Bot, Component, Layout, Plug, Server, Smartphone, Zap } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassCard } from "@/components/ui/GlassCard";
import { SERVICES } from "@/data/profile-data";
import { PROFILE } from "@/constants/profile";
import { fadeUp, staggerContainer, viewportOnce } from "@/animations/variants";

const ICONS: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  bot: Bot,
  layout: Layout,
  component: Component,
  plug: Plug,
  server: Server,
  smartphone: Smartphone,
  zap: Zap,
};

const PROCESS = [
  { title: "Talk", detail: "Tell me what the business needs, on WhatsApp or email." },
  { title: "Scope and quote", detail: "I send a clear scope and a price before any work starts." },
  { title: "Build", detail: "I build it and share progress so you can give feedback early." },
  { title: "Hand over", detail: "You get the finished site and I keep making changes as you ask." },
] as const;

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
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--color-electric)]/15">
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

        <ol className="mt-14 grid gap-4 sm:grid-cols-4">
          {PROCESS.map((step, i) => (
            <li key={step.title} className="rounded-2xl glass p-5">
              <span className="font-mono text-xs text-[var(--color-electric)]">0{i + 1}</span>
              <h3 className="mt-2 font-medium">{step.title}</h3>
              <p className="mt-1 text-sm text-[var(--color-muted)]">{step.detail}</p>
            </li>
          ))}
        </ol>

        <div className="mt-12 flex flex-col items-center gap-4 text-center">
          <p className="text-[var(--color-muted)]">
            Have a business that needs a website or app? Tell me what you need and I'll reply with a scoped quote.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href={`https://wa.me/918307555327?text=${encodeURIComponent("Hi Dhruv, I'd like a website/app built. Can we talk?")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[var(--color-electric)] px-6 py-3 text-sm font-medium text-[var(--color-on-accent)] transition-opacity hover:opacity-90"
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
