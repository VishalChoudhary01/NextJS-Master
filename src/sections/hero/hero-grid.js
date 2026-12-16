"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";

const easing = [0.22, 1, 0.36, 1];
const opacityCycle = [0.72, 0.86, 1, 0.86, 0.72];
const restingCell = { opacity: 0.78 };

function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

// Sample unique positions from the real rendered grid instead of guessing
// fixed column ranges for each breakpoint.
function createRandomCells(gridElement) {
  const cellSize =
    Number.parseFloat(
      getComputedStyle(gridElement).getPropertyValue("--hero-grid-cell"),
    ) || 40;

  const columns = Math.floor(gridElement.clientWidth / cellSize);
  const rows = Math.floor(gridElement.clientHeight / cellSize);
  const totalCells = columns * rows;

  if (!columns || !rows || !totalCells) return [];

  // Fill roughly 5.5% of the available grid, with a useful minimum and cap.
  const count = Math.min(
    totalCells,
    Math.min(110, Math.max(32, Math.round(totalCells * 0.055))),
  );

  // Partial Fisher-Yates shuffle gives unique, evenly distributed positions.
  const positions = Array.from({ length: totalCells }, (_, index) => index);
  const cells = [];

  for (let index = 0; index < count; index += 1) {
    const randomIndex = randomInt(index, totalCells - 1);
    [positions[index], positions[randomIndex]] = [
      positions[randomIndex],
      positions[index],
    ];

    const position = positions[index];

    cells.push({
      col: (position % columns) + 1,
      row: Math.floor(position / columns) + 1,
      delay: Number((Math.random() * 2.5).toFixed(2)),
      repeatDelay: Number((3.8 + Math.random() * 3).toFixed(2)),
    });
  }

  return cells;
}

function FilledCell({ cell, shouldAnimate }) {
  return (
    <motion.div
      initial={restingCell}
      animate={shouldAnimate ? { opacity: opacityCycle } : restingCell}
      transition={
        shouldAnimate
          ? {
              duration: 3.2,
              delay: cell.delay,
              repeat: Infinity,
              repeatDelay: cell.repeatDelay,
              ease: easing,
              times: [0, 0.2, 0.5, 0.8, 1],
            }
          : { duration: 0.2 }
      }
      style={{
        gridColumnStart: cell.col,
        gridRowStart: cell.row,
      }}
      className="size-[var(--hero-grid-cell)]"
    >
      <div className="size-full rounded-[2px] border border-[#9C7A3D]/55 bg-[#B28A43]/42 dark:border-brand-primary/20 dark:bg-brand-primary/14 dark:opacity-70" />
    </motion.div>
  );
}

export function HeroGrid() {
  const [gridCells, setGridCells] = useState([]);
  const gridRef = useRef(null);
  const gridLayerRef = useRef(null);
  const isInView = useInView(gridRef, { amount: 0.01 });
  const prefersReducedMotion = Boolean(useReducedMotion());
  const shouldAnimate = isInView && !prefersReducedMotion;

  useEffect(() => {
    const gridElement = gridLayerRef.current;
    if (!gridElement) return undefined;

    const observer = new ResizeObserver(() => {
      setGridCells(createRandomCells(gridElement));
    });

    observer.observe(gridElement);

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={gridRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[1] overflow-hidden"
    >
      {/* Keep the full grid flat; only the overall layer is angled. */}
      <div className="absolute -inset-[34%] [transform:rotate(-8deg)_scale(1.22)] [transform-origin:58%_46%] sm:[transform:rotate(-8deg)_scale(1.25)] xl:[transform:rotate(-8deg)_scale(1.28)]">
        <div
          ref={gridLayerRef}
          className="absolute inset-0 grid [grid-template-columns:repeat(auto-fill,var(--hero-grid-cell))] [grid-auto-rows:var(--hero-grid-cell)] [align-content:start] [justify-content:start]"
        >
          {/* Subtle base grid lines sit behind the randomly filled cells. */}
          <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,color-mix(in_srgb,var(--foreground)_10%,transparent)_1px,transparent_1px),linear-gradient(to_bottom,color-mix(in_srgb,var(--foreground)_10%,transparent)_1px,transparent_1px)] [background-size:var(--hero-grid-cell)_var(--hero-grid-cell)] opacity-25 dark:bg-[linear-gradient(to_right,color-mix(in_srgb,var(--brand-primary)_14%,transparent)_1px,transparent_1px),linear-gradient(to_bottom,color-mix(in_srgb,var(--brand-primary)_14%,transparent)_1px,transparent_1px)] dark:opacity-20" />

          {gridCells.map((cell, index) => (
            <FilledCell
              key={index}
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
