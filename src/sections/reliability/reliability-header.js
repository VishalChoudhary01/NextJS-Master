"use client";

import { motion } from "motion/react";

export function ReliabilityHeader({ prefersReduced }) {
  return (
    <motion.header
      initial={prefersReduced ? "visible" : "hidden"}
      whileInView="visible"
      viewport={{ once: true, amount: 0.25 }}
      variants={{
        hidden: { opacity: 0, y: 8 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.44, ease: [0.22, 1, 0.36, 1] },
        },
      }}
      className="grid gap-4 lg:grid-cols-[minmax(0,0.9fr)_minmax(18rem,0.6fr)] lg:items-end lg:gap-12"
    >
      <div>
        <div className="mb-4 flex items-center gap-3">
          <span className="h-px w-7 bg-brand-primary" aria-hidden="true" />
          <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
            Failure handling
          </span>
        </div>

        <h2
          id="reliability-heading"
          className="max-w-2xl text-[1.9rem] font-semibold leading-[1.1] tracking-[-0.04em] text-foreground sm:text-[2.45rem]"
        >
          Incomplete output stays out of your project folder.
        </h2>
      </div>

      <p className="max-w-lg text-[14px] leading-6 text-muted-foreground sm:text-[15px] lg:pb-1">
        Generation happens in a temporary staging directory. Your requested
        destination is only used after validation succeeds, and the CLI has
        separate recovery behavior for failed runs and failed final moves.
      </p>
    </motion.header>
  );
}
