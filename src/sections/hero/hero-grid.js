"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";

const easing = [0.22, 1, 0.36, 1];

// Stable tile coordinates align to the same responsive CSS grid as the lines.
const gridCells = [
  // Mobile: keep illumination in the open right-hand field.
  { col: 10, row: 8, delay: 0.25, repeatDelay: 11.4, visibility: "mobile" },
  { col: 13, row: 14, delay: 7.1, repeatDelay: 13.2, visibility: "mobile" },
  { col: 11, row: 20, delay: 2.8, repeatDelay: 12.6, visibility: "mobile" },
  { col: 13, row: 26, delay: 9.4, repeatDelay: 14.1, visibility: "mobile" },

  // Tablet: spread a few more tiles across the wider composition.
  { col: 19, row: 5, delay: 5.5, repeatDelay: 12.8, visibility: "tablet" },
  { col: 23, row: 10, delay: 1.3, repeatDelay: 14.4, visibility: "tablet" },
  { col: 20, row: 16, delay: 8.2, repeatDelay: 11.8, visibility: "tablet" },
  { col: 25, row: 22, delay: 3.9, repeatDelay: 13.6, visibility: "tablet" },

  // Desktop: tiles occupy the architectural field around the content columns.
  { col: 21, row: 4, delay: 6.8, repeatDelay: 13.8, visibility: "desktop" },
  { col: 25, row: 8, delay: 0.9, repeatDelay: 11.6, visibility: "desktop" },
  { col: 28, row: 13, delay: 10.1, repeatDelay: 14.8, visibility: "desktop" },
  { col: 23, row: 18, delay: 4.4, repeatDelay: 12.2, visibility: "desktop" },
  { col: 31, row: 22, delay: 1.9, repeatDelay: 15.2, visibility: "desktop" },
  { col: 27, row: 27, delay: 8.7, repeatDelay: 13.1, visibility: "desktop" },
];

const cellMotion = {
  opacity: [0.035, 0.38, 0.9, 0.42, 0.035],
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
  if (visibility === "mobile") return "block sm:hidden";
  if (visibility === "tablet") return "hidden sm:block xl:hidden";
  return "hidden xl:block";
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
      className="pointer-events-none absolute inset-0 z-[1] overflow-hidden [perspective:1100px]"
    >
      <div className="absolute -inset-[18%] [transform:rotate(-7deg)_scale(1.08)] [transform-origin:58%_44%] [transform-style:preserve-3d] max-xl:[mask-image:linear-gradient(180deg,transparent_0%,#000_15%,#000_88%,transparent_100%)]">
        <div
          className="absolute inset-0 grid [grid-template-columns:repeat(auto-fill,var(--hero-grid-cell))] [grid-auto-rows:var(--hero-grid-cell)] [align-content:start] [justify-content:start] [transform-style:preserve-3d] [mask-image:linear-gradient(90deg,transparent_0%,transparent_30%,#000_48%,#000_88%,transparent_100%)] max-sm:[mask-image:linear-gradient(90deg,transparent_0%,transparent_48%,#000_65%,#000_92%,transparent_100%)] sm:max-xl:[mask-image:linear-gradient(90deg,transparent_0%,transparent_35%,#000_52%,#000_90%,transparent_100%)]"
        >
          <div
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,color-mix(in_srgb,var(--border)_30%,transparent)_1px,transparent_1px),linear-gradient(to_bottom,color-mix(in_srgb,var(--border)_30%,transparent)_1px,transparent_1px)] [background-size:var(--hero-grid-cell)_var(--hero-grid-cell)] opacity-[0.22] dark:opacity-[0.3]"
          />

          {gridCells.map((cell) => (
            <motion.div
              key={cell.visibility + "-" + cell.col + "-" + cell.row}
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
                gridColumnStart: cell.col,
                gridRowStart: cell.row,
                transformStyle: "preserve-3d",
              }}
              className={[
                "relative size-[var(--hero-grid-cell)] rounded-[2px] border border-brand-primary/45",
                "bg-brand-primary/20 shadow-[0_10px_18px_-8px_rgba(161,122,39,0.22)]",
                "dark:border-brand-primary/55 dark:bg-brand-primary/25 dark:shadow-[0_12px_20px_-8px_rgba(235,196,93,0.22)]",
                visibilityClass(cell.visibility),
              ].join(" ")}
            >
              <span className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-brand-primary to-transparent opacity-90" />
              <span className="absolute inset-x-1 bottom-1 h-px bg-brand-primary/45" />
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
