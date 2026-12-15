"use client";

import { motion } from "motion/react";

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.065, delayChildren: 0.035 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 8 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
  },
};

export function ExamplesHeader({ prefersReduced }) {
  return (
    <motion.div
      variants={stagger}
      initial={prefersReduced ? "visible" : "hidden"}
      whileInView="visible"
      viewport={{ once: true, amount: 0.28 }}
      className="mb-7 max-w-[760px] sm:mb-8 lg:mb-9"
    >
      <motion.p
        variants={fadeUp}
        className="mb-3 flex items-center gap-3 font-mono text-[9px] font-semibold uppercase tracking-[0.18em] text-brand-primary"
      >
        <span
          className="block h-px w-6 bg-brand-primary/70"
          aria-hidden="true"
        />
        Real configurations
      </motion.p>

      <motion.h2
        id="examples-heading"
        variants={fadeUp}
        className="text-[clamp(1.8rem,3.2vw,2.7rem)] font-semibold leading-[1.08] tracking-[-0.055em] text-foreground"
      >
        One generator. Three project-shaped foundations.
      </motion.h2>

      <motion.p
        variants={fadeUp}
        className="mt-3 max-w-[620px] text-[12px] leading-[1.75] text-muted sm:text-[13px]"
      >
        Versioned examples of the files and options written for three common
        project shapes.
      </motion.p>
    </motion.div>
  );
}
