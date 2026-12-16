"use client";

import { motion, useReducedMotion } from "motion/react";

const glyphVariants = {
  hidden: { opacity: 0, scale: 0.76, rotate: -16, y: 2 },
  visible: {
    opacity: 1,
    scale: 1,
    rotate: 0,
    y: 0,
    transition: { type: "spring", stiffness: 250, damping: 18, mass: 0.55 },
  },
  hover: {
    scale: 1.1,
    rotate: 8,
    y: -1,
    transition: { type: "spring", stiffness: 420, damping: 15, mass: 0.35 },
  },
};

const glyphVariantsReduced = {
  hidden: { opacity: 1, scale: 1, rotate: 0, y: 0 },
  visible: { opacity: 1, scale: 1, rotate: 0, y: 0 },
};

const labelVariants = {
  hidden: { opacity: 0, x: -5 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.34, delay: 0.045, ease: [0.22, 1, 0.36, 1] },
  },
};

const labelVariantsReduced = {
  hidden: { opacity: 1, x: 0 },
  visible: { opacity: 1, x: 0 },
};

const toneClasses = {
  default: "text-muted",
  accent: "text-brand-primary",
  decision: "text-brand-decision",
  inverse: "text-[#C6A85E]",
};

export function SectionEyebrow({ icon: Icon, label, variants, tone = "default", className = "" }) {
  const prefersReduced = Boolean(useReducedMotion());

  return (
    <motion.div variants={variants} className={`flex items-center ${className}`}>
      <motion.div
        whileHover={prefersReduced ? undefined : "hover"}
        className="inline-flex items-center gap-2.5"
      >
        <motion.span
          variants={prefersReduced ? glyphVariantsReduced : glyphVariants}
          aria-hidden="true"
          className={`inline-flex shrink-0 ${toneClasses[tone] || toneClasses.default}`}
        >
          <Icon size={15} strokeWidth={1.7} />
        </motion.span>
        <motion.span
          variants={prefersReduced ? labelVariantsReduced : labelVariants}
          className={`font-mono text-[9px] font-medium uppercase tracking-[0.17em] sm:text-[10px] ${toneClasses[tone] || toneClasses.default}`}
        >
          {label}
        </motion.span>
      </motion.div>
    </motion.div>
  );
}
