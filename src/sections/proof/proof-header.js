"use client";

import { motion } from "motion/react";

/* ── Motion variants — §25 ───────────────────────────────── */

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.06, delayChildren: 0.05 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 8 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
};

const eyebrowIn = {
  hidden: { opacity: 0, x: -12 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
  },
};

const lineGrow = {
  hidden: { scaleX: 0 },
  visible: {
    scaleX: 1,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: 0.1 },
  },
};

/* ── Component ───────────────────────────────────────────── */

export function ProofHeader({ prefersReduced }) {
  return (
    <motion.div
      variants={stagger}
      initial={prefersReduced ? "visible" : "hidden"}
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      className="mb-14 text-center sm:mb-12 md:mb-14 lg:mb-16"
    >
      {/* Eyebrow — §48A: "SEE IT RUN" */}
      <motion.div
        variants={eyebrowIn}
        className="mb-5 flex items-center justify-center gap-3"
      >
        <motion.span
          variants={lineGrow}
          className="block h-px w-6 origin-left bg-muted/40"
        />
        <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-muted/60">
          See it run
        </span>
        <motion.span
          variants={lineGrow}
          className="block h-px w-6 origin-right bg-muted/40"
        />
      </motion.div>

      {/* Headline — §48A */}
      <motion.h2
        id="real-run-title"
        variants={fadeUp}
        className="mx-auto max-w-2xl text-xl font-bold leading-[1.25] tracking-[-0.01em] text-foreground sm:text-4xl md:text-[2.5rem] lg:text-[2.75rem]"
      >
        From one command to a working foundation.
      </motion.h2>

      {/* Copy — §48A */}
      <motion.p
        variants={fadeUp}
        className="mx-auto mt-6 max-w-lg text-base leading-relaxed text-muted sm:text-lg"
      >
        Run the generator, make your choices, and watch the project take
        shape from the terminal.
      </motion.p>
    </motion.div>
  );
}
