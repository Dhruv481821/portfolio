import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import type { PointerEvent } from "react";
import type { ReactNode } from "react";
import { cn } from "@/utils/cn";

/**
 * Card surface used ~19 times across the page.
 *
 * Note `.glass` no longer carries a `backdrop-filter` — see `index.css`. With
 * this many instances on screen, re-blurring each one's backdrop every frame
 * was the single largest scroll cost in the app.
 *
 * Framer Motion drives only `y` here (a composited transform). Border colour
 * and shadow are left to CSS `:hover`, so the two systems aren't both writing
 * paint properties on the same element.
 */
export function GlassCard({
  children,
  className,
  hover = true,
}: {
  children: ReactNode;
  className?: string;
  hover?: boolean;
}) {
  const reduceMotion = useReducedMotion();
  const tiltEnabled = hover && !reduceMotion;
  const rx = useSpring(useMotionValue(0), { stiffness: 220, damping: 22 });
  const ry = useSpring(useMotionValue(0), { stiffness: 220, damping: 22 });

  /** Subtle 3D tilt toward the pointer. Mouse only: touch scrolling must not tilt. */
  function onPointerMove(e: PointerEvent<HTMLDivElement>) {
    if (!tiltEnabled || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    ry.set(px * 8);
    rx.set(-py * 8);
  }
  function onPointerLeave() {
    rx.set(0);
    ry.set(0);
  }

  return (
    <motion.div
      onPointerMove={tiltEnabled ? onPointerMove : undefined}
      onPointerLeave={tiltEnabled ? onPointerLeave : undefined}
      style={tiltEnabled ? { rotateX: rx, rotateY: ry, transformPerspective: 900 } : undefined}
      whileHover={hover ? { y: -6 } : undefined}
      transition={{ type: "spring", stiffness: 300, damping: 24 }}
      className={cn(
        "glass rounded-2xl p-6 transition-[border-color,box-shadow] duration-300",
        hover && "glass-hover hover:shadow-[0_12px_50px_-16px_var(--color-electric)]",
        className
      )}
    >
      {children}
    </motion.div>
  );
}
