"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";

const easing = [0.22, 1, 0.36, 1];

// Fixed coordinates keep the grid aligned across renders and avoid hydration
// differences. Each breakpoint adds only the amount of detail its layout can carry.
const gridCells = [
  // Mobile-safe cells: stay near the outer edge and lower negative space.
  { col: 8, row: 4, delay: 0.3, repeatDelay: 8.8, visibility: "always" },
  { col: 9, row: 10, delay: 3.1, repeatDelay: 11.2, visibility: "always" },
  { col: 7, row: 14, delay: 5.7, repeatDelay: 9.6, visibility: "always" },
  { col: 9, row: 18, delay: 8.2, repeatDelay: 12.4, visibility: "always" },

  // Additional cells for wider tablet layouts.
  { col: 12, row: 3, delay: 1.8, repeatDelay: 10.8, visibility: "tablet" },
  { col: 15, row: 8, delay: 6.4, repeatDelay: 9.2, visibility: "tablet" },
  { col: 12, row: 15, delay: 4.1, repeatDelay: 12.8, visibility: "tablet" },
  { col: 16, row: 20, delay: 9.3, repeatDelay: 10.2, visibility: "tablet" },

  // Desktop cells extend into the open field beside the terminal preview.
  { col: 18, row: 4, delay: 2.6, repeatDelay: 12.2, visibility: "desktop" },
  { col: 22, row: 7, delay: 7.1, repeatDelay: 9.8, visibility: "desktop" },
  { col: 19, row: 14, delay: 5.1, repeatDelay: 11.6, visibility: "desktop" },
  { col: 24, row: 18, delay: 10.2, repeatDelay: 13.4, visibility: "desktop" },
];

const cellMotion = {
  opacity: [0.02, 0.28, 0.58, 0.3, 0.02],
  y: [0, -1, -3, -1, 0],
  z: [0, 2, 8, 2, 0],
  rotateX: [0, -2, -6, -2, 0],
  rotateY: [0, 2, 5, 2, 0],
  scale: [1, 1.015, 1.045, 1.015, 1],
};

const restingCell = {
  opacity: 0.035,
  y: 0,
  z: 0,
  rotateX: 0,
  rotateY: 0,
  scale: 1,
};

function visibilityClass(visibility) {
  if (visibility === "tablet") return "hidden sm:block xl:hidden";
  if (visibility === "desktop") return "hidden xl:block";
  return "block";
}

export function HeroGrid() {
  const gridRef = useRef(null);
  const isInView = useInView(gridRef, { amount: 0.01 });
  const prefersReducedMotion = Boolean(useReducedMotion());
  const shouldAnimate = isInView && !prefersReducedMotion;

  return (
    <div
      ref={gridRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[1] overflow-hidden [--hero-grid-cell:30px] sm:[--hero-grid-cell:40px] md:[--hero-grid-cell:42px] xl:[--hero-grid-cell:48px] [perspective:1000px] max-xl:[mask-image:linear-gradient(180deg,transparent_0%,#000_28%,#000_76%,transparent_100%)] xl:[mask-image:linear-gradient(90deg,transparent_0%,transparent_38%,#000_56%,#000_84%,transparent_100%)]"
    >
      {gridCells.map((cell, index) => (
        <motion.div
          key={index}
          initial={restingCell}
          animate={shouldAnimate ? cellMotion : restingCell}
          transition={
            shouldAnimate
              ? {
                  duration: 2.9,
                  delay: cell.delay,
                  repeat: Infinity,
                  repeatDelay: cell.repeatDelay,
                  ease: easing,
                  times: [0, 0.22, 0.43, 0.76, 1],
                }
              : { duration: 0.2 }
          }
          style={{
            "--tile-col": cell.col,
            "--tile-row": cell.row,
            transformStyle: "preserve-3d",
          }}
          className={[
            "absolute left-[calc(var(--tile-col)*var(--hero-grid-cell))] top-[calc(var(--tile-row)*var(--hero-grid-cell))]",
            "size-[var(--hero-grid-cell)] rounded-[2px] border border-brand-primary/25",
            "bg-brand-primary/[0.12] shadow-[0_7px_14px_rgba(161,122,39,0.12)]",
            "dark:border-brand-primary/30 dark:bg-brand-primary/[0.13] dark:shadow-[0_9px_18px_rgba(235,196,93,0.14)]",
            visibilityClass(cell.visibility),
          ].join(" ")}
        >
          <span className="absolute inset-x-0 top-0 h-px bg-brand-primary/70" />
          <span className="absolute inset-x-1 bottom-1 h-px bg-brand-primary/25" />
        </motion.div>
      ))}
    </div>
  );
}
