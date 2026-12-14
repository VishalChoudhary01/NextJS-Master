"use client";

import { motion } from "motion/react";

export function ComparisonStepList({ steps, accent = false, rowVariants }) {
  return (
    <motion.ul
      variants={{ visible: { transition: { staggerChildren: 0.055 } } }}
      className="flex flex-col border-t border-border/55"
    >
      {steps.map((step) => (
        <motion.li
          key={step.title}
          variants={rowVariants}
          className="flex gap-3 border-b border-border/45 py-3.5 last:border-b-0 sm:py-4"
        >
          <span
            className={`mt-[6px] size-[5px] shrink-0 rounded-full ${accent ? "bg-brand-primary" : "bg-border-strong"}`}
            aria-hidden="true"
          />
          <div className="min-w-0">
            <p
              className={`text-[12px] font-medium leading-snug sm:text-[13px] ${accent ? "text-foreground" : "text-muted"}`}
            >
              {step.title}
            </p>
            <p className="mt-1 text-[11px] leading-[1.65] text-muted sm:text-xs">
              {step.description}
            </p>
          </div>
        </motion.li>
      ))}
    </motion.ul>
  );
}
