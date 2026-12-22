import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Download, Menu, Moon, Sun, X } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { NAV_HREFS, NAV_LINKS } from "@/constants/navigation";
import { PROFILE } from "@/constants/profile";
import { useActiveSection } from "@/hooks/useActiveSection";
import { useTheme } from "@/context/ThemeContext";
import { scrollToId } from "@/utils/scroll";
import { cn } from "@/utils/cn";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const activeId = useActiveSection(NAV_HREFS);

  useEffect(() => {
    let queued = false;

    function onScroll() {
      // rAF-coalesce: scroll fires far more often than we can paint, and we
      // only care about one boolean. This also guarantees the read of
      // `window.scrollY` happens at frame time rather than mid-scroll.
      if (queued) return;
      queued = true;
      requestAnimationFrame(() => {
        queued = false;
        const next = window.scrollY > 24;
        setScrolled((prev) => (prev === next ? prev : next));
      });
    }

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  function handleNavClick(href: string) {
    setMobileOpen(false);
    scrollToId(href);
  }

  return (
    <header
      className={cn(
        // No transition here. `transition-all` used to animate the padding
        // change, but padding is a layout property: 300ms of per-frame reflow on
        // a fixed bar, every time you cross the 24px threshold. The py-5 -> py-3
        // snap is imperceptible next to the nav's own colour fade.
        "fixed inset-x-0 top-0 z-50",
        scrolled ? "py-3" : "py-5"
      )}
    >
      <div className="section-container">
        <nav
          className={cn(
            "flex items-center justify-between rounded-2xl px-4 py-2.5 transition-[background-color,border-color] duration-300",
            scrolled && "glass-blur"
          )}
          aria-label="Primary"
        >
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick("#home");
            }}
            className="font-[var(--font-display)] text-lg font-semibold tracking-tight"
          >
            <span className="inline-flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--color-electric)] font-serif text-[15px] font-bold tracking-tight text-[var(--color-on-accent)]"
              >
                DS
              </span>
              <span className="hidden text-sm font-semibold xl:inline">Dhruv Sharma</span>
            </span>
            <span className="sr-only">{PROFILE.name} — Home</span>
          </a>

          {/* Desktop links */}
          <ul className="hidden items-center gap-0.5 xl:flex">
            {NAV_LINKS.map((link) => (
              <li key={link.href} className="relative">
                <a
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.href);
                  }}
                  className={cn(
                    "relative whitespace-nowrap rounded-full px-3 py-2 text-[13px] font-medium transition-colors",
                    activeId === link.href
                      ? "text-[var(--color-text)]"
                      : "text-[var(--color-muted)] hover:text-[var(--color-text)]"
                  )}
                >
                  {activeId === link.href && (
                    <motion.span
                      layoutId="nav-active-indicator"
                      className="absolute inset-0 rounded-full bg-white/5"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 30,
                      }}
                    />
                  )}
                  <span className="relative">{link.label}</span>
                </a>
              </li>
            ))}
          </ul>

          <div className="hidden items-center gap-1 xl:flex">
            <div className="mr-1 flex items-center gap-1">
              <button
                onClick={toggleTheme}
                aria-label={
                  theme === "dark"
                    ? "Switch to light theme"
                    : "Switch to dark theme"
                }
                className="rounded-full p-2.5 text-[var(--color-muted)] transition-colors hover:bg-white/5 hover:text-[var(--color-text)]"
              >
                {theme === "dark" ? (
                  <Sun size={17} />
                ) : (
                  <Moon size={17} />
                )}
              </button>

              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="rounded-full p-2.5 text-[var(--color-muted)] transition-colors hover:bg-white/5 hover:text-[var(--color-text)]"
              >
                <FaGithub size={17} />
              </a>

              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="rounded-full p-2.5 text-[var(--color-muted)] transition-colors hover:bg-white/5 hover:text-[var(--color-text)]"
              >
                <FaLinkedin size={17} />
              </a>
            </div>

            <a
              href={PROFILE.resumeUrl}
              download
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-gradient-to-r from-[var(--color-electric)] to-[var(--color-purple)] px-4 py-2.5 text-sm font-medium text-[var(--color-on-accent)] shadow-[0_0_24px_-8px_var(--color-electric)] transition-shadow hover:shadow-[0_0_32px_-6px_var(--color-electric)]"
            >
              <Download size={15} />
              Resume
            </a>
          </div>

          {/* Mobile toggle */}
          <button
            className="rounded-full p-2 text-[var(--color-text)] xl:hidden"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </nav>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden xl:hidden"
          >
            <div className="section-container mt-2">
              <div className="glass-blur flex flex-col gap-1 rounded-2xl p-4">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(link.href);
                    }}
                    className={cn(
                      "rounded-xl px-4 py-3 text-sm font-medium transition-colors",
                      activeId === link.href
                        ? "bg-white/5 text-[var(--color-text)]"
                        : "text-[var(--color-muted)]"
                    )}
                  >
                    {link.label}
                  </a>
                ))}

                <div className="mt-2 flex items-center gap-2 border-t border-[var(--color-border)] pt-4">
                  <button
                    onClick={toggleTheme}
                    className="rounded-full p-2.5 text-[var(--color-muted)] hover:bg-white/5"
                    aria-label="Toggle theme"
                  >
                    {theme === "dark" ? (
                      <Sun size={17} />
                    ) : (
                      <Moon size={17} />
                    )}
                  </button>

                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full p-2.5 text-[var(--color-muted)] hover:bg-white/5"
                    aria-label="GitHub"
                  >
                    <FaGithub size={17} />
                  </a>

                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full p-2.5 text-[var(--color-muted)] hover:bg-white/5"
                    aria-label="LinkedIn"
                  >
                    <FaLinkedin size={17} />
                  </a>

                  <a
                    href={PROFILE.resumeUrl}
                    download
                    className="ml-auto inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[var(--color-electric)] to-[var(--color-purple)] px-4 py-2.5 text-sm font-medium text-[var(--color-on-accent)]"
                  >
                    <Download size={15} />
                    Resume
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}