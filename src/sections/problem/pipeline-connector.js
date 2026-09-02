"use client";

import { motion, AnimatePresence } from "motion/react";

/* ── Pipeline connector ──────────────────────────────────── */

export function PipelineConnector({
  status = "upcoming",
  direction = "horizontal",
  prefersReduced = false,
}) {
  const isHorizontal = direction === "horizontal";

  /* ── Line styling by status — all use transition-colors ── */
  const lineClasses = {
    completed: "bg-border-strong",
    active: "bg-border-strong/70",
    upcoming: "bg-border/40",
  };

  const arrowColor = {
    completed: "text-border-strong",
    active: "text-border-strong/80",
    upcoming: "text-border/40",
  };

  /* ── Horizontal connector ────────────────────────── */
  if (isHorizontal) {
    return (
      <div
        className="relative mx-1.5 flex items-center sm:mx-2 xl:mx-3"
        aria-hidden="true"
      >
        {/* Track line — smooth color transition */}
        <div
          className={`h-px min-w-6 flex-1 transition-colors duration-500 ${lineClasses[status]}`}
        />

        {/* Arrowhead */}
        <svg
          width="10"
          height="10"
          viewBox="0 0 10 10"
          fill="none"
          className={`ml-0.5 shrink-0 transition-colors duration-500 ${arrowColor[status]}`}
        >
          <path
            d="M2 1L8 5L2 9"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>

        {/* Active particle with fade */}
        <AnimatePresence>
          {status === "active" && !prefersReduced && (
            <motion.span
              key="particle"
              className="absolute top-1/2 left-0 size-1.5 -translate-y-1/2 rounded-full bg-brand-primary shadow-[0_0_6px_1px_var(--color-brand-primary)]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, left: ["0px", "calc(100% - 6px)"] }}
              exit={{ opacity: 0 }}
              transition={{
                opacity: { duration: 0.3 },
                left: { duration: 1.6, repeat: Infinity, ease: "linear" },
              }}
            />
          )}
        </AnimatePresence>
      </div>
    );
  }

  /* ── Vertical connector ──────────────────────────── */
  return (
    <div
      className="relative flex flex-col items-center py-0.5"
      aria-hidden="true"
    >
      {/* Track line — smooth color transition */}
      <div
        className={`w-px min-h-5 flex-1 transition-colors duration-500 ${lineClasses[status]}`}
      />

      {/* Downward arrowhead */}
      <svg
        width="10"
        height="10"
        viewBox="0 0 10 10"
        fill="none"
        className={`mt-0.5 shrink-0 transition-colors duration-500 ${arrowColor[status]}`}
      >
        <path
          d="M1 2L5 8L9 2"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      {/* Active particle with fade */}
      <AnimatePresence>
        {status === "active" && !prefersReduced && (
          <motion.span
            key="particle"
            className="absolute top-0 left-1/2 size-1.5 -translate-x-1/2 rounded-full bg-brand-primary shadow-[0_0_6px_1px_var(--color-brand-primary)]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, top: ["0px", "calc(100% - 6px)"] }}
            exit={{ opacity: 0 }}
            transition={{
              opacity: { duration: 0.3 },
              top: { duration: 1.6, repeat: Infinity, ease: "linear" },
            }}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
