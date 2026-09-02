"use client";

import { motion } from "motion/react";
import { ComparisonStepList } from "./comparison-step-list";

/* ── Motion variant ──────────────────────────────────────── */

const fadeUp = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
};

/* ── Component ───────────────────────────────────────────── */

export function ComparisonCard({
  title,
  dotColor,
  titleColor,
  steps,
  accent = false,
  caption,
  prefersReduced,
}) {
  return (
    <motion.article
      variants={fadeUp}
      className={`rounded-lg border bg-background p-6 sm:p-8 ${
        accent
          ? "border-brand-primary/20"
          : "border-border"
      }`}
    >
      <div className="mb-5 flex items-center gap-2.5">
        <span className={`inline-block size-1.5 rounded-full ${dotColor}`} />
        <h3 className={`text-[12px] font-semibold uppercase tracking-wider ${titleColor}`}>
          {title}
        </h3>
      </div>

      <ComparisonStepList
        steps={steps}
        accent={accent}
        prefersReduced={prefersReduced}
      />

      {caption && (
        <div className="mt-5 border-t border-border/30 pt-4">
          <p className="text-[13px] text-muted">
            {caption}
          </p>
        </div>
      )}
    </motion.article>
  );
}
