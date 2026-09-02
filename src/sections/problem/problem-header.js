"use client";

import { motion } from "motion/react";

/* ── Motion variants ─────────────────────────────────────── */

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.06, delayChildren: 0.05 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 12 },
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

/**
 * Section header: eyebrow accent, h2 headline, and supporting copy.
 * Motion components rely on the parent stagger for coordinated timing.
 */
export function ProblemHeader({ prefersReduced }) {
  return (
    <motion.div
      variants={stagger}
      initial={prefersReduced ? "visible" : "hidden"}
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      className="mb-14 text-center sm:mb-12 md:mb-14 lg:mb-16"
    >
      {/* Eyebrow — match hero style */}
      <motion.div
        variants={eyebrowIn}
        className="mb-5 flex items-center justify-center gap-3"
      >
        <motion.span
          variants={lineGrow}
          className="block h-px w-6 origin-left bg-muted/40"
        />
        <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-muted/60">
          The setup after the setup
        </span>
        <motion.span
          variants={lineGrow}
          className="block h-px w-6 origin-right bg-muted/40"
        />
      </motion.div>

      {/* Headline — §43 */}
      <motion.h2
        id="problem-heading"
        variants={fadeUp}
        className="mx-auto max-w-2xl text-xl font-bold leading-[1.25] tracking-[-0.01em] text-foreground sm:text-4xl md:text-[2.5rem] lg:text-[2.75rem]"
      >
        Creating the Next.js app isn&apos;t the{" "}
        <span className="text-muted">time-consuming part.</span>
      </motion.h2>

      {/* Copy — §43: missing in previous version */}
      <motion.p
        variants={fadeUp}
        className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg"
      >
        The repeated work starts when you add the libraries,
        configuration, providers, UI, and structure your application
        actually needs.
      </motion.p>
    </motion.div>
  );
}
