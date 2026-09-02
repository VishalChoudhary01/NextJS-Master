"use client";

import { motion } from "motion/react";

/* ── Motion variant ──────────────────────────────────────── */

const stepIn = {
  hidden: { opacity: 0, y: 8 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.35,
      ease: [0.22, 1, 0.36, 1],
      delay: 0.2 + i * 0.05,
    },
  }),
};

/* ── Component ───────────────────────────────────────────── */

export function ComparisonStepList({ steps, accent = false, prefersReduced }) {
  return (
    <ul className="flex flex-col" role="list">
      {steps.map((step, i) => (
        <motion.li
          key={step}
          custom={i}
          variants={stepIn}
          initial={prefersReduced ? "visible" : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.5 }}
          className={`flex items-center gap-3 border-b border-border/30 py-3 last:border-b-0 ${
            accent ? "last:border-b-0" : ""
          }`}
        >
          {/* Dot indicator */}
          <span
            className={`inline-block size-1.5 shrink-0 rounded-full ${
              accent ? "bg-brand-primary" : "bg-border"
            }`}
            aria-hidden="true"
          />
          <span
            className={`text-[14px] sm:text-[15px] ${
              accent
                ? "font-medium text-foreground"
                : "text-muted"
            }`}
          >
            {step}
          </span>
        </motion.li>
      ))}
    </ul>
  );
}
