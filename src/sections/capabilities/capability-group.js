"use client";

import { motion } from "motion/react";
import { accentMap } from "./capabilities.data";

/* ── Motion variants ─────────────────────────────────────── */

const cardIn = {
  hidden: { opacity: 0, y: 16 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.45,
      ease: [0.22, 1, 0.36, 1],
      delay: 0.1 + i * 0.08,
    },
  }),
};

const dotIn = {
  hidden: { opacity: 0, scale: 0.75 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.2, ease: [0.22, 1, 0.36, 1], delay: 0.25 },
  },
};

const rowIn = {
  hidden: { opacity: 0, x: 4 },
  visible: (i) => ({
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.3,
      ease: [0.22, 1, 0.36, 1],
      delay: 0.3 + i * 0.05,
    },
  }),
};

/* ── Hover border colors ─────────────────────────────────── */

const hoverBorder = {
  "brand-primary": "rgba(37, 99, 235, 0.3)",
  "brand-decision": "rgba(245, 158, 11, 0.3)",
  "brand-verified": "rgba(15, 118, 110, 0.3)",
};

/* ── Component ───────────────────────────────────────────── */

export function CapabilityGroup({ category, index, prefersReduced }) {
  const colors = accentMap[category.accent];

  return (
    <motion.div
      custom={index}
      variants={cardIn}
      initial={prefersReduced ? "visible" : "hidden"}
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      whileHover={
        prefersReduced
          ? undefined
          : { y: -2, transition: { duration: 0.16, ease: [0.22, 1, 0.36, 1] } }
      }
      className="group rounded-[6px] border border-border bg-surface-raised p-5 transition-[border-color] duration-160 hover:border-[var(--hover-border)] lg:p-6"
      style={{ "--hover-border": hoverBorder[category.accent] }}
    >
      {/* Category header — dot + label */}
      <div className="mb-6 flex items-center gap-2.5">
        <motion.span
          variants={dotIn}
          initial={prefersReduced ? "visible" : "hidden"}
          whileInView="visible"
          viewport={{ once: true }}
          className={`inline-block size-[6px] rounded-full ${colors.dot}`}
          aria-hidden="true"
        />
        <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-foreground/60 dark:text-foreground/50">
          {category.label}
        </span>
      </div>

      {/* Numbered capability rows */}
      <ul className="flex flex-col gap-4" role="list">
        {category.items.map((item, itemIdx) => (
          <motion.li
            key={item}
            custom={itemIdx}
            variants={rowIn}
            initial={prefersReduced ? "visible" : "hidden"}
            whileInView="visible"
            viewport={{ once: true }}
            className="flex items-baseline gap-3"
          >
            {/* Two-digit index — category color */}
            <span
              className={`w-5 shrink-0 text-right text-[11px] font-medium tabular-nums ${colors.number}`}
            >
              {String(itemIdx + 1).padStart(2, "0")}
            </span>
            {/* Technology label */}
            <span className="text-[14px] font-medium text-foreground/80 dark:text-foreground/70 lg:text-[15px]">
              {item}
            </span>
          </motion.li>
        ))}
      </ul>
    </motion.div>
  );
}
