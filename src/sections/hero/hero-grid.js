"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";

const easing = [0.22, 1, 0.36, 1];

// Scattered CSS-grid coordinates keep the fill pattern varied and deterministic.
const gridCells = [
  // Mobile: 14 cells.
  { col: 10, row: 8, delay: 0.2, repeatDelay: 6.1, tier: "mobile" },
  { col: 13, row: 13, delay: 3.4, repeatDelay: 6.8, tier: "mobile" },
  { col: 11, row: 18, delay: 6.2, repeatDelay: 5.9, tier: "mobile" },
  { col: 14, row: 23, delay: 1.7, repeatDelay: 7.1, tier: "mobile" },
  { col: 9, row: 28, delay: 8.1, repeatDelay: 6.4, tier: "mobile" },
  { col: 15, row: 32, delay: 4.8, repeatDelay: 7.3, tier: "mobile" },
  { col: 16, row: 10, delay: 5.6, repeatDelay: 6.5, tier: "mobile" },
  { col: 8, row: 16, delay: 10.2, repeatDelay: 6.0, tier: "mobile" },
  { col: 16, row: 22, delay: 2.9, repeatDelay: 7.0, tier: "mobile" },
  { col: 12, row: 5, delay: 7.1, repeatDelay: 6.6, tier: "mobile" },
  { col: 18, row: 15, delay: 1.1, repeatDelay: 7.2, tier: "mobile" },
  { col: 11, row: 25, delay: 9.0, repeatDelay: 6.3, tier: "mobile" },
  { col: 17, row: 29, delay: 5.2, repeatDelay: 7.1, tier: "mobile" },
  { col: 7, row: 21, delay: 3.8, repeatDelay: 6.7, tier: "mobile" },

  // Tablet adds eight cells (22 total).
  { col: 17, row: 5, delay: 2.5, repeatDelay: 6.7, tier: "tablet" },
  { col: 22, row: 10, delay: 7.4, repeatDelay: 6.2, tier: "tablet" },
  { col: 19, row: 17, delay: 0.9, repeatDelay: 7.2, tier: "tablet" },
  { col: 24, row: 24, delay: 5.1, repeatDelay: 6.5, tier: "tablet" },
  { col: 17, row: 12, delay: 9.1, repeatDelay: 6.1, tier: "tablet" },
  { col: 26, row: 19, delay: 3.7, repeatDelay: 6.9, tier: "tablet" },
  { col: 21, row: 29, delay: 8.3, repeatDelay: 6.4, tier: "tablet" },
  { col: 25, row: 6, delay: 4.4, repeatDelay: 7.0, tier: "tablet" },

  // Desktop adds fourteen more cells (36 total).
  { col: 27, row: 4, delay: 6.6, repeatDelay: 6.3, tier: "desktop" },
  { col: 31, row: 8, delay: 1.2, repeatDelay: 7.1, tier: "desktop" },
  { col: 35, row: 13, delay: 8.7, repeatDelay: 6.6, tier: "desktop" },
  { col: 28, row: 19, delay: 3.1, repeatDelay: 7.3, tier: "desktop" },
  { col: 33, row: 25, delay: 5.8, repeatDelay: 6.0, tier: "desktop" },
  { col: 25, row: 30, delay: 9.4, repeatDelay: 6.9, tier: "desktop" },
  { col: 37, row: 6, delay: 2.2, repeatDelay: 6.6, tier: "desktop" },
  { col: 30, row: 11, delay: 7.6, repeatDelay: 6.2, tier: "desktop" },
  { col: 36, row: 17, delay: 4.6, repeatDelay: 7.1, tier: "desktop" },
  { col: 29, row: 24, delay: 11.0, repeatDelay: 6.4, tier: "desktop" },
  { col: 39, row: 21, delay: 0.7, repeatDelay: 7.2, tier: "desktop" },
  { col: 26, row: 14, delay: 10.5, repeatDelay: 6.5, tier: "desktop" },
  { col: 34, row: 31, delay: 3.9, repeatDelay: 6.8, tier: "desktop" },
  { col: 40, row: 10, delay: 6.0, repeatDelay: 7.3, tier: "desktop" },

  // Wide screens add eight cells (44 total).
  { col: 39, row: 6, delay: 2.1, repeatDelay: 7.2, tier: "wide" },
  { col: 43, row: 12, delay: 7.8, repeatDelay: 6.4, tier: "wide" },
  { col: 38, row: 21, delay: 4.2, repeatDelay: 7.0, tier: "wide" },
  { col: 45, row: 29, delay: 10.1, repeatDelay: 6.2, tier: "wide" },
  { col: 48, row: 9, delay: 3.3, repeatDelay: 6.8, tier: "wide" },
  { col: 41, row: 16, delay: 8.9, repeatDelay: 6.1, tier: "wide" },
  { col: 46, row: 22, delay: 5.5, repeatDelay: 7.1, tier: "wide" },
  { col: 44, row: 4, delay: 1.6, repeatDelay: 6.6, tier: "wide" },
];

const opacityByTier = {
  mobile: [0.18, 0.3, 0.44, 0.3, 0.18],
  tablet: [0.18, 0.31, 0.46, 0.31, 0.18],
  desktop: [0.18, 0.32, 0.48, 0.32, 0.18],
  wide: [0.18, 0.33, 0.5, 0.33, 0.18],
};

const restingCell = { opacity: 0.18 };

function visibilityClass(tier) {
  if (tier === "tablet") return "hidden sm:block";
  if (tier === "desktop") return "hidden lg:block";
  if (tier === "wide") return "hidden 2xl:block";
  return "block";
}

function FilledCell({ cell, shouldAnimate }) {
  return (
    <motion.div
      initial={restingCell}
      animate={
        shouldAnimate
          ? { opacity: opacityByTier[cell.tier] }
          : restingCell
      }
      transition={
        shouldAnimate
          ? {
              duration: 2.6,
              delay: cell.delay,
              repeat: Infinity,
              repeatDelay: cell.repeatDelay,
              ease: easing,
              times: [0, 0.2, 0.48, 0.76, 1],
            }
          : { duration: 0.2 }
      }
      style={{
        gridColumnStart: cell.col,
        gridRowStart: cell.row,
      }}
      className={[
        "size-[var(--hero-grid-cell)] rounded-[2px]",
        "border border-[#9C7A3D]/30 bg-[#B28A43]/28",
        "dark:border-brand-primary/30 dark:bg-brand-primary/24",
        visibilityClass(cell.tier),
      ].join(" ")}
    />
  );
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
      className="pointer-events-none absolute inset-0 z-[1] overflow-hidden"
    >
      {/* Keep the full grid flat; only the overall layer is angled. */}
      <div className="absolute -inset-[34%] [transform:rotate(-8deg)_scale(1.22)] [transform-origin:58%_46%] sm:[transform:rotate(-8deg)_scale(1.25)] xl:[transform:rotate(-8deg)_scale(1.28)]">
        <div className="absolute inset-0 grid [grid-template-columns:repeat(auto-fill,var(--hero-grid-cell))] [grid-auto-rows:var(--hero-grid-cell)] [align-content:start] [justify-content:start]">
          {/* Subtle base grid lines sit behind the softly filled cells. */}
          <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,color-mix(in_srgb,var(--foreground)_10%,transparent)_1px,transparent_1px),linear-gradient(to_bottom,color-mix(in_srgb,var(--foreground)_10%,transparent)_1px,transparent_1px)] [background-size:var(--hero-grid-cell)_var(--hero-grid-cell)] opacity-25 dark:bg-[linear-gradient(to_right,color-mix(in_srgb,var(--brand-primary)_14%,transparent)_1px,transparent_1px),linear-gradient(to_bottom,color-mix(in_srgb,var(--brand-primary)_14%,transparent)_1px,transparent_1px)] dark:opacity-20" />

          {gridCells.map((cell) => (
            <FilledCell
              key={cell.tier + "-" + cell.col + "-" + cell.row}
              cell={cell}
              shouldAnimate={shouldAnimate}
            />
          ))}
        </div>
      </div>

      {/* Edge fades keep the grid quiet beneath the hero content. */}
      <div className="absolute inset-0 z-[2] bg-[linear-gradient(90deg,var(--background)_0%,transparent_20%,transparent_88%,var(--background)_100%),linear-gradient(180deg,var(--background)_0%,transparent_12%,transparent_90%,var(--background)_100%)]" />
    </div>
  );
}
