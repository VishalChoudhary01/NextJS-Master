"use client";

import { motion } from "motion/react";

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08, delayChildren: 0.04 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.48, ease: [0.22, 1, 0.36, 1] },
  },
};

export function WorkflowHeader({ prefersReduced }) {
  return (
    <motion.div
      variants={stagger}
      initial={prefersReduced ? "visible" : "hidden"}
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      className="mb-10 grid gap-5 sm:mb-12 sm:grid-cols-[minmax(0,1.2fr)_minmax(250px,0.8fr)] sm:items-end sm:gap-10 lg:mb-14 lg:gap-16"
    >
      <div>
        <motion.div variants={fadeUp} className="mb-4 flex items-center gap-3">
          <span className="block h-px w-6 bg-brand-primary/70" aria-hidden="true" />
          <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-muted">
            Behind the generator
          </span>
        </motion.div>

        <motion.h2
          id="workflow-heading"
          variants={fadeUp}
          className="max-w-[720px] text-[clamp(1.8rem,3.2vw,2.75rem)] font-semibold leading-[1.08] tracking-[-0.055em] text-foreground"
        >
          Your choices become a verified foundation.
        </motion.h2>
      </div>

      <motion.p
        variants={fadeUp}
        className="max-w-[440px] text-[13px] leading-[1.8] text-muted sm:justify-self-end sm:text-[14px]"
      >
        The CLI collects your requirements, builds the selected architecture
        in a staging project, then checks the result before moving it into your
        destination.
      </motion.p>
    </motion.div>
  );
}
