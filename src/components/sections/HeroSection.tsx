import { memo, useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowRight, Download, MapPin } from "lucide-react";
import { PROFILE } from "@/constants/profile";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { scrollToId } from "@/utils/scroll";
import { PROJECTS } from "@/data/projects";

/**
 * The typewriter is its own memoized component on purpose.
 *
 * It re-renders roughly every 65ms, forever. When this state lived in
 * `HeroSection`, every one of those ticks re-rendered the entire hero subtree —
 * the schema-graph background, both floating cards, every button — around 15
 * times a second for the whole session. Isolating it means each tick now
 * touches exactly one text node.
 */
const Typewriter = memo(function Typewriter({
  words,
  typingSpeed = 65,
  pause = 1600,
}: {
  words: readonly string[];
  typingSpeed?: number;
  pause?: number;
}) {
  const [text, setText] = useState("");
  const [wordIndex, setWordIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[wordIndex % words.length];
    let timeout: number;

    if (!deleting && text === current) {
      timeout = window.setTimeout(() => setDeleting(true), pause);
    } else if (deleting && text === "") {
      setDeleting(false);
      setWordIndex((i) => i + 1);
    } else {
      timeout = window.setTimeout(
        () => {
          setText((prev) =>
            deleting ? prev.slice(0, -1) : current.slice(0, prev.length + 1)
          );
        },
        deleting ? typingSpeed / 2 : typingSpeed
      );
    }
    return () => window.clearTimeout(timeout);
  }, [text, deleting, wordIndex, words, typingSpeed, pause]);

  return (
    <>
      {text}
      <span className="ml-0.5 inline-block h-5 w-[2px] translate-y-0.5 animate-pulse bg-[var(--color-cyan)]" />
    </>
  );
});

const HERO_PROJECT_IDS = ["ultron", "seema-enterprises", "foxpet-ai"] as const;

const BLOBS = [
  { color: "var(--blob-1)", className: "-left-32 -top-24 h-[34rem] w-[34rem]", delay: "0s" },
  { color: "var(--blob-2)", className: "-right-24 top-24 h-[30rem] w-[30rem]", delay: "-5s" },
  { color: "var(--blob-3)", className: "bottom-[-12rem] left-1/3 h-[32rem] w-[32rem]", delay: "-8s" },
] as const;

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  /** Pauses the CSS loops (blobs, floating cards) while the hero is off-screen. */
  const heroInView = useInView(sectionRef, { amount: 0.05 });
  const featured = HERO_PROJECT_IDS.map((id) => PROJECTS.find((p) => p.id === id)).filter(
    (p): p is NonNullable<typeof p> => Boolean(p)
  );

  return (
    <section
      ref={sectionRef}
      id="home"
      data-hero-paused={heroInView ? "false" : "true"}
      className="relative flex min-h-screen flex-col items-center overflow-hidden pt-32 pb-16"
    >
      {BLOBS.map((b, i) => (
        <div
          key={i}
          aria-hidden="true"
          className={`depth-blob ${b.className}`}
          style={{ ["--blob-c" as string]: b.color, animationDelay: b.delay }}
        />
      ))}

      <div className="section-container relative z-10 flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="flex flex-wrap items-center justify-center gap-3"
        >
          <Badge dot>{PROFILE.status}</Badge>
          <Badge>
            <MapPin size={12} className="text-[var(--color-cyan)]" />
            {PROFILE.location}
          </Badge>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.05 }}
          className="mt-7 max-w-4xl font-[var(--font-display)] text-5xl font-bold leading-[1.02] tracking-tight text-balance sm:text-6xl lg:text-8xl"
        >
          Code that feels <span className="gradient-text">alive</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3, delay: 0.1 }}
          className="mt-5 text-lg font-semibold sm:text-xl"
        >
          {PROFILE.name}
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3, delay: 0.1 }}
          className="mt-2 h-8 font-[var(--font-mono)] text-base text-[var(--color-cyan)] sm:text-lg"
          aria-live="polite"
        >
          <Typewriter words={PROFILE.roles} />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.15 }}
          className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--color-muted)] sm:text-lg"
        >
          {PROFILE.tagline}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.2 }}
          className="mt-8 flex flex-wrap justify-center gap-3"
        >
          <Button
            icon={<Download size={16} />}
            iconPosition="left"
            onClick={() => {
              const a = document.createElement("a");
              a.href = PROFILE.resumeUrl;
              a.download = "";
              a.click();
            }}
          >
            Download Resume
          </Button>
          <Button
            variant="secondary"
            icon={<ArrowRight size={16} />}
            onClick={() => scrollToId("#projects")}
          >
            View Projects
          </Button>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
        className="depth-stage section-container relative z-10 mt-14 grid w-full gap-6 pb-6 lg:mt-auto lg:grid-cols-3 lg:gap-8 lg:pt-14"
      >
        {featured.map((p, i) => (
          <button
            key={p.id}
            type="button"
            onClick={() => scrollToId("#projects")}
            style={{ animationDelay: `${-i * 2}s` }}
            className={`depth-card flex cursor-pointer flex-col gap-2 rounded-3xl p-6 text-left ${
              i === 1
                ? "bg-[var(--color-text)] text-[var(--color-bg)]"
                : "glass"
            }`}
          >
            <span
              className={`text-xs font-semibold ${
                i === 1 ? "text-[var(--color-bg)] opacity-80" : "text-[var(--color-electric)]"
              }`}
            >
              {p.category}
            </span>
            <span className="font-[var(--font-display)] text-2xl font-bold">{p.title}</span>
            <span
              className={`text-sm leading-relaxed ${
                i === 1 ? "text-[var(--color-bg)] opacity-85" : "text-[var(--color-muted)]"
              }`}
            >
              {p.tagline}
            </span>
          </button>
        ))}
      </motion.div>
    </section>
  );
}
