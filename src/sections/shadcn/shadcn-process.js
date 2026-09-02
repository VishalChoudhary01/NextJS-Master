"use client";

import { motion } from "motion/react";
import { flowSteps } from "./shadcn.data";

/* ── Motion variant ──────────────────────────────────────── */

const stepIn = {
  hidden: { opacity: 0, y: 8 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.4,
      ease: [0.22, 1, 0.36, 1],
      delay: 0.15 + i * 0.07,
    },
  }),
};

/* ── Component ───────────────────────────────────────────── */

export function ShadcnProcess({ prefersReduced }) {
  return (
    <div>
      <div className="mb-5 flex items-center gap-2">
        <span className="text-[11px] font-bold uppercase tracking-[0.15em] text-muted/60 dark:text-muted/70">
          Process
        </span>
      </div>

      <div className="flex flex-col">
        {flowSteps.map((step, i) => (
          <motion.div
            key={step}
            custom={i}
            variants={stepIn}
            initial={prefersReduced ? "visible" : "hidden"}
            whileInView="visible"
            viewport={{ once: true, amount: 0.5 }}
            className="flex items-center gap-3"
          >
            {/* Step indicator */}
            <div className="flex flex-col items-center">
              <div className="flex size-7 shrink-0 items-center justify-center rounded border border-border bg-surface-raised text-[10px] font-bold tabular-nums text-muted dark:border-border/60 dark:bg-surface-raised/80">
                {i + 1}
              </div>
              {i < flowSteps.length - 1 && (
                <div className="my-1 h-4 w-px bg-border/50 dark:bg-border/40" />
              )}
            </div>

            {/* Step label */}
            <span className="pb-6 text-[14px] font-medium text-foreground/80 dark:text-foreground/70 sm:text-[15px]">
              {step}
            </span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
