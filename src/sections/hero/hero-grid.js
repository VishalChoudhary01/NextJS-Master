"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";

const easing = [0.22, 1, 0.36, 1];

// Generate a fresh, sparse cell pattern on each page load.
// Each responsive tier gets its own column range so cells stay distributed.
const gridTiers = [
  { tier: "mobile", minCount: 6, maxCount: 8, minCol: 5, maxCol: 15 },
  { tier: "tablet", minCount: 3, maxCount: 5, minCol: 16, maxCol: 26 },
  { tier: "desktop", minCount: 5, maxCount: 7, minCol: 27, maxCol: 39 },
  { tier: "wide", minCount: 3, maxCount: 4, minCol: 40, maxCol: 51 },
];

function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function createRandomCells() {
  const occupied = new Set();

  return gridTiers.flatMap(({ tier, minCount, maxCount, minCol, maxCol }) => {
    const cells = [];
    const targetCount = randomInt(minCount, maxCount);
    let attempts = 0;

    while (cells.length < targetCount && attempts < targetCount * 30) {
      attempts += 1;

      const col = randomInt(minCol, maxCol);
      const row = randomInt(4, 29);
      const position = `${col}-${row}`;

      if (occupied.has(position)) continue;
      occupied.add(position);

      cells.push({
        col,
        row,
        delay: Number((Math.random() * 10).toFixed(2)),
        repeatDelay: Number((5.5 + Math.random() * 3).toFixed(2)),
        tier,
      });
    }

    return cells;
  });
}

const opacityByTier = {
  mobile: [0.24, 0.4, 0.58, 0.4, 0.24],
  tablet: [0.24, 0.42, 0.62, 0.42, 0.24],
  desktop: [0.24, 0.44, 0.66, 0.44, 0.24],
  wide: [0.24, 0.46, 0.68, 0.46, 0.24],
};

const restingCell = { opacity: 0.24 };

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
        "border border-[#9C7A3D]/40 bg-[#B28A43]/36",
        "dark:border-brand-primary/40 dark:bg-brand-primary/32",
        visibilityClass(cell.tier),
      ].join(" ")}
    />
  );
}

export function HeroGrid() {
  const [gridCells, setGridCells] = useState([]);

  useEffect(() => {
    setGridCells(createRandomCells());
  }, []);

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
