"use client";

import { motion } from "motion/react";
import { ComparisonStepList } from "./comparison-step-list";

const sceneReveal = {
  hidden: (direction) => ({
    clipPath: direction === "left"
      ? "inset(0 100% 0 0)"
      : "inset(0 0 0 100%)",
    scale: 1.045,
  }),
  visible: {
    clipPath: "inset(0 0 0 0)",
    scale: 1,
    transition: {
      clipPath: { duration: 0.74, ease: [0.22, 1, 0.36, 1] },
      scale: { duration: 0.9, ease: [0.22, 1, 0.36, 1] },
    },
  },
};

const panelReveal = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.48,
      delay: 0.12,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const rowVariants = {
  hidden: { opacity: 0, x: -7 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.34, ease: [0.22, 1, 0.36, 1] },
  },
};

export function ComparisonCard({
  eyebrow,
  title,
  description,
  steps,
  visualKind,
  revealFrom,
  sceneIndex,
  accent = false,
  prefersReduced = false,
  className = "",
}) {
  return (
    <motion.article
      initial={prefersReduced ? "visible" : "hidden"}
      whileInView="visible"
      viewport={{ once: true, amount: 0.18 }}
      className={`comparison-panel comparison-panel--${visualKind} min-w-0 ${className}`}
    >
      <motion.div
        aria-hidden="true"
        custom={revealFrom}
        variants={sceneReveal}
        className={`comparison-visual comparison-visual--${visualKind}`}
      >
        <span className="comparison-visual__index">{sceneIndex} / {visualKind === "manual" ? "MANUAL ROUTE" : "CHOICE-FIRST"}</span>
        <span className="comparison-visual__coordinate comparison-visual__coordinate--top">FOUNDATION / 0{sceneIndex}</span>
        <span className="comparison-visual__coordinate comparison-visual__coordinate--bottom">NEXTJS MASTER</span>
      </motion.div>

      <motion.div
        variants={panelReveal}
        className={`comparison-glass-panel ${accent ? "comparison-glass-panel--accent" : ""}`}
      >
        <div className="comparison-panel__header">
          <p className={`comparison-panel__eyebrow ${accent ? "text-brand-primary" : ""}`}>
            {eyebrow}
          </p>
          <h3 className={`comparison-panel__title ${accent ? "comparison-panel__title--accent" : ""}`}>
            {title}
          </h3>
          <p className="comparison-panel__description">{description}</p>
        </div>

        <ComparisonStepList
          steps={steps}
          accent={accent}
          rowVariants={rowVariants}
          prefersReduced={prefersReduced}
        />
      </motion.div>
    </motion.article>
  );
}
