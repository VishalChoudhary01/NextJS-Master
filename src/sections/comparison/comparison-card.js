"use client";

import { motion } from "motion/react";
import { ComparisonStepList } from "./comparison-step-list";

const columnVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.48,
      ease: [0.22, 1, 0.36, 1],
      staggerChildren: 0.055,
      delayChildren: 0.08,
    },
  },
};

const rowVariants = {
  hidden: { opacity: 0, y: 7 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.36, ease: [0.22, 1, 0.36, 1] },
  },
};

export function ComparisonCard({
  eyebrow,
  title,
  description,
  steps,
  accent = false,
  className = "",
}) {
  return (
    <motion.article
      variants={columnVariants}
      className={`min-w-0 border-t pt-5 sm:pt-6 ${accent ? "border-brand-primary/70" : "border-border"} ${className}`}
    >
      <motion.div variants={rowVariants} className="mb-5">
        <p
          className={`mb-2 font-mono text-[9px] uppercase tracking-[0.16em] ${accent ? "text-brand-primary" : "text-muted/65"}`}
        >
          {eyebrow}
        </p>
        <h3
          className={`text-[17px] font-semibold tracking-[-0.025em] sm:text-[19px] ${accent ? "text-foreground" : "text-muted"}`}
        >
          {title}
        </h3>
        <p className="mt-2 max-w-[390px] text-[12px] leading-[1.7] text-muted sm:text-[13px]">
          {description}
        </p>
      </motion.div>

      <ComparisonStepList steps={steps} accent={accent} rowVariants={rowVariants} />
    </motion.article>
  );
}
