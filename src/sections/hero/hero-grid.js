"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";

const easing = [0.22, 1, 0.36, 1];

// Cell positions are CSS-grid coordinates, not viewport pixels. The enlarged
// plane keeps these positions inside the visible crop at each breakpoint.
const gridCells = [
  // Mobile: nine cells, concentrated in the lower/right negative space.
  { col: 10, row: 8, delay: 0.2, repeatDelay: 6.1, tier: "mobile" },
  { col: 13, row: 13, delay: 3.4, repeatDelay: 6.8, tier: "mobile" },
  { col: 11, row: 18, delay: 6.2, repeatDelay: 5.9, tier: "mobile" },
  { col: 14, row: 23, delay: 1.7, repeatDelay: 7.1, tier: "mobile" },
  { col: 9, row: 28, delay: 8.1, repeatDelay: 6.4, tier: "mobile" },
  { col: 15, row: 32, delay: 4.8, repeatDelay: 7.3, tier: "mobile" },
  { col: 16, row: 10, delay: 5.6, repeatDelay: 6.5, tier: "mobile" },
  { col: 8, row: 16, delay: 10.2, repeatDelay: 6.0, tier: "mobile" },
  { col: 16, row: 22, delay: 2.9, repeatDelay: 7.0, tier: "mobile" },

  // Tablet adds six cells as the layout gains width (15 total).
  { col: 17, row: 5, delay: 2.5, repeatDelay: 6.7, tier: "tablet" },
  { col: 22, row: 10, delay: 7.4, repeatDelay: 6.2, tier: "tablet" },
  { col: 19, row: 17, delay: 0.9, repeatDelay: 7.2, tier: "tablet" },
  { col: 24, row: 24, delay: 5.1, repeatDelay: 6.5, tier: "tablet" },
  { col: 17, row: 12, delay: 9.1, repeatDelay: 6.1, tier: "tablet" },
  { col: 26, row: 19, delay: 3.7, repeatDelay: 6.9, tier: "tablet" },

  // Desktop adds ten cells across the expanded architectural field (25 total).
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

  // Wide screens add six more cells (31 total) without increasing mobile density.
  { col: 39, row: 6, delay: 2.1, repeatDelay: 7.2, tier: "wide" },
  { col: 43, row: 12, delay: 7.8, repeatDelay: 6.4, tier: "wide" },
  { col: 38, row: 21, delay: 4.2, repeatDelay: 7.0, tier: "wide" },
  { col: 45, row: 29, delay: 10.1, repeatDelay: 6.2, tier: "wide" },
  { col: 48, row: 9, delay: 3.3, repeatDelay: 6.8, tier: "wide" },
  { col: 41, row: 16, delay: 8.9, repeatDelay: 6.1, tier: "wide" },
];

const motionByTier = {
  mobile: {
    opacity: [0.06, 0.42, 0.92, 0.46, 0.06],
    y: [0, -1, -2, -1, 0],
    z: [0, 1, 4, 1, 0],
    rotateX: [0, -1, -3, -1, 0],
    rotateY: [0, 1, 2, 1, 0],
    scale: [1, 1.012, 1.03, 1.012, 1],
  },
  tablet: {
    opacity: [0.06, 0.44, 0.94, 0.48, 0.06],
    y: [0, -1, -2, -1, 0],
    z: [0, 1, 6, 1, 0],
    rotateX: [0, -1, -4, -1, 0],
    rotateY: [0, 1, 3, 1, 0],
    scale: [1, 1.012, 1.035, 1.012, 1],
  },
  desktop: {
    opacity: [0.06, 0.46, 0.96, 0.5, 0.06],
    y: [0, -1, -3, -1, 0],
    z: [0, 2, 8, 2, 0],
    rotateX: [0, -2, -5, -2, 0],
    rotateY: [0, 2, 4, 2, 0],
    scale: [1, 1.015, 1.04, 1.015, 1],
  },
  wide: {
    opacity: [0.06, 0.48, 0.98, 0.52, 0.06],
    y: [0, -2, -3, -2, 0],
    z: [0, 2, 9, 2, 0],
    rotateX: [0, -2, -5, -2, 0],
    rotateY: [0, 2, 4, 2, 0],
    scale: [1, 1.015, 1.045, 1.015, 1],
  },
};

const restingCell = {
  opacity: 0.045,
  y: 0,
  z: 0,
  rotateX: 0,
  rotateY: 0,
  scale: 1,
};

function visibilityClass(tier) {
  if (tier === "tablet") return "hidden sm:block";
  if (tier === "desktop") return "hidden lg:block";
  if (tier === "wide") return "hidden 2xl:block";
  return "block";
}

function ExtrudedCell({ cell, shouldAnimate }) {
  const animation = motionByTier[cell.tier];

  return (
    <motion.div
      initial={restingCell}
      animate={shouldAnimate ? animation : restingCell}
      transition={
        shouldAnimate
          ? {
              duration: 2.2,
              delay: cell.delay,
              repeat: Infinity,
              repeatDelay: cell.repeatDelay,
              ease: easing,
              times: [0, 0.2, 0.42, 0.76, 1],
            }
          : { duration: 0.2 }
      }
      style={{
        gridColumnStart: cell.col,
        gridRowStart: cell.row,
        transformStyle: "preserve-3d",
      }}
      className={[
        "relative size-[var(--hero-grid-cell)] rounded-[2px]",
        "[transform-style:preserve-3d]",
        visibilityClass(cell.tier),
      ].join(" ")}
    >
      {/* Lower body remains on the grid plane and gives the tile a visible edge. */}
      <span className="absolute inset-0 rounded-[2px] border border-[#9C7A3D]/45 bg-[#9C7A3D]/30 dark:border-brand-primary/50 dark:bg-[#8D6A32]/55" />

      {/* Right and lower faces create a restrained extruded-shell profile. */}
      <span className="absolute inset-y-0 right-0 z-[1] w-[3px] origin-left bg-[#8C682F]/85 [transform:rotateY(90deg)] dark:bg-[#76551F]/95" />
      <span className="absolute inset-x-0 bottom-0 z-[1] h-[3px] origin-top bg-[#A17A39]/85 [transform:rotateX(-90deg)] dark:bg-[#98702C]/95" />

      {/* The top face lifts above the base and catches the brass highlight. */}
      <span className="absolute inset-0 z-[2] rounded-[2px] border border-[#A98243]/75 bg-gradient-to-br from-[#E1CC99]/65 via-[#B28A43]/45 to-[#8F6A31]/55 shadow-[0_7px_12px_-7px_rgba(112,81,31,0.36)] [transform:translateZ(2px)] dark:border-brand-primary/75 dark:from-[#EBC45D]/75 dark:via-[#B88D3D]/55 dark:to-[#805D29]/70 dark:shadow-[0_9px_15px_-7px_rgba(235,196,93,0.24)]" />

      <span className="absolute inset-x-0 top-0 z-[3] h-[2px] bg-gradient-to-r from-transparent via-[#F0D995] to-transparent opacity-90 [transform:translateZ(2.5px)] dark:via-[#F6D983]" />
      <span className="absolute inset-x-1 bottom-1 z-[3] h-px bg-[#765923]/55 [transform:translateZ(5px)] dark:bg-[#F0D17B]/55" />
    </motion.div>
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
      className="pointer-events-none absolute inset-0 z-[1] overflow-hidden [perspective:1200px]"
    >
      {/* The 3D plane is enlarged before rotation so its corners cover the hero. */}
      <div className="absolute -inset-[34%] [transform:rotateX(10deg)_rotateY(-4deg)_rotateZ(-8deg)_scale(1.22)] [transform-origin:58%_46%] [transform-style:preserve-3d] sm:[transform:rotateX(12deg)_rotateY(-5deg)_rotateZ(-8deg)_scale(1.25)] xl:[transform:rotateX(15deg)_rotateY(-6deg)_rotateZ(-8deg)_scale(1.28)]">
        <div className="absolute inset-0 grid [grid-template-columns:repeat(auto-fill,var(--hero-grid-cell))] [grid-auto-rows:var(--hero-grid-cell)] [align-content:start] [justify-content:start] [transform-style:preserve-3d]">
          {/* Light mode uses quiet ink lines; dark mode uses warm brass-gray lines. */}
          <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,color-mix(in_srgb,var(--foreground)_13%,transparent)_1px,transparent_1px),linear-gradient(to_bottom,color-mix(in_srgb,var(--foreground)_13%,transparent)_1px,transparent_1px)] [background-size:var(--hero-grid-cell)_var(--hero-grid-cell)] opacity-45 dark:bg-[linear-gradient(to_right,color-mix(in_srgb,var(--brand-primary)_17%,transparent)_1px,transparent_1px),linear-gradient(to_bottom,color-mix(in_srgb,var(--brand-primary)_17%,transparent)_1px,transparent_1px)] dark:opacity-35" />

          {gridCells.map((cell) => (
            <ExtrudedCell
              key={cell.tier + "-" + cell.col + "-" + cell.row}
              cell={cell}
              shouldAnimate={shouldAnimate}
            />
          ))}
        </div>
      </div>

      {/* Fade is a separate 2D overlay so it never flattens the 3D tile plane. */}
      <div className="absolute inset-0 z-[2] bg-[linear-gradient(90deg,var(--background)_0%,transparent_20%,transparent_88%,var(--background)_100%),linear-gradient(180deg,var(--background)_0%,transparent_12%,transparent_90%,var(--background)_100%)]" />
    </div>
  );
}
