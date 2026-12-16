"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";

const easing = [0.22, 1, 0.36, 1];

// Coordinates are fixed to the hero's responsive grid so tiles remain stable
// through hydration and never jump as the page renders.
const gridCells = [
  // Mobile: keep the few visible tiles toward the lower-right negative space.
  { col: 8, row: 18, delay: 0.25, repeatDelay: 11.4, visibility: "always" },
  { col: 9, row: 24, delay: 7.1, repeatDelay: 13.2, visibility: "always" },
  { col: 7, row: 30, delay: 2.8, repeatDelay: 12.6, visibility: "always" },
  { col: 9, row: 36, delay: 9.4, repeatDelay: 14.1, visibility: "always" },

  // Tablet: add a small number of tiles as the canvas gains width.
  { col: 12, row: 5, delay: 5.5, repeatDelay: 12.8, visibility: "tablet" },
  { col: 15, row: 11, delay: 1.3, repeatDelay: 14.4, visibility: "tablet" },
  { col: 12, row: 18, delay: 8.2, repeatDelay: 11.8, visibility: "tablet" },
  { col: 16, row: 24, delay: 3.9, repeatDelay: 13.6, visibility: "tablet" },

  // Desktop: the extra cells sit in the open architectural field, away from
  // the left copy column and under the right-side preview's visual footprint.
  { col: 18, row: 4, delay: 6.8, repeatDelay: 13.8, visibility: "desktop" },
  { col: 22, row: 8, delay: 0.9, repeatDelay: 11.6, visibility: "desktop" },
  { col: 19, row: 14, delay: 10.1, repeatDelay: 14.8, visibility: "desktop" },
  { col: 24, row: 18, delay: 4.4, repeatDelay: 12.2, visibility: "desktop" },
  { col: 27, row: 24, delay: 1.9, repeatDelay: 15.2, visibility: "desktop" },
  { col: 21, row: 28, delay: 8.7, repeatDelay: 13.1, visibility: "desktop" },
];

const cellMotion = {
  opacity: [0.025, 0.2, 0.46, 0.24, 0.025],
  y: [0, -1, -2, -1, 0],
  z: [0, 1, 5, 1, 0],
  rotateX: [0, -1, -4, -1, 0],
  rotateY: [0, 1, 3, 1, 0],
  scale: [1, 1.01, 1.03, 1.01, 1],
};

const restingCell = {
  opacity: 0.025,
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
      className="pointer-events-none absolute inset-0 z-[1] overflow-hidden [perspective:1000px] max-xl:[mask-image:linear-gradient(180deg,transparent_0%,#000_28%,#000_76%,transparent_100%)] xl:[mask-image:linear-gradient(90deg,transparent_0%,transparent_38%,#000_56%,#000_84%,transparent_100%)]"
    >
      <div className="absolute inset-0 [transform-style:preserve-3d] max-sm:[mask-image:linear-gradient(90deg,transparent_0%,transparent_54%,#000_78%,transparent_100%)]">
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
              "bg-brand-primary/[0.12] shadow-[0_6px_12px_rgba(161,122,39,0.1)]",
              "dark:border-brand-primary/30 dark:bg-brand-primary/[0.13] dark:shadow-[0_7px_14px_rgba(235,196,93,0.12)]",
              visibilityClass(cell.visibility),
            ].join(" ")}
          >
            <span className="absolute inset-x-0 top-0 h-px bg-brand-primary/70" />
            <span className="absolute inset-x-1 bottom-1 h-px bg-brand-primary/25" />
          </motion.div>
        ))}
      </div>
    </div>
  );
}
