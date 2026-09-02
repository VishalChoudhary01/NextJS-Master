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

export function ValidationHeader({ prefersReduced }) {
  return (
    <motion.div
      variants={stagger}
      initial={prefersReduced ? "visible" : "hidden"}
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      className="mb-14 text-center sm:mb-12 md:mb-14 lg:mb-16"
    >
      {/* Eyebrow */}
      <motion.div
        variants={eyebrowIn}
        className="mb-5 flex items-center justify-center gap-3"
      >
        <motion.span
          variants={lineGrow}
          className="block h-px w-6 origin-left bg-muted/40"
        />
        <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-muted/60">
          Validated output
        </span>
        <motion.span
          variants={lineGrow}
          className="block h-px w-6 origin-right bg-muted/40"
        />
      </motion.div>

      {/* Headline — §67 */}
      <motion.h2
        id="validation-heading"
        variants={fadeUp}
        className="mx-auto max-w-2xl text-xl font-bold leading-[1.25] tracking-[-0.01em] text-foreground sm:text-4xl md:text-[2.5rem] lg:text-[2.75rem]"
      >
        Generation isn&apos;t finished when the files exist.
      </motion.h2>

      {/* Copy — §67 */}
      <motion.p
        variants={fadeUp}
        className="mx-auto mt-6 max-w-lg text-base leading-relaxed text-muted sm:text-lg"
      >
        A useful generated project needs more than installed dependencies.
        Its architecture, imports, integrations, and application should
        agree with the choices that created it.
      </motion.p>
    </motion.div>
  );
}
