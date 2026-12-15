"use client";

import { motion } from "motion/react";

const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.06, delayChildren: 0.04 } } };
const fadeUp = { hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } } };

export function ShadcnHeader({ prefersReduced }) {
  return (
    <motion.div variants={stagger} initial={prefersReduced ? "visible" : "hidden"} whileInView="visible" viewport={{ once: true, amount: 0.3 }} className="mb-9 max-w-[680px] sm:mb-11">
      <motion.p variants={fadeUp} className="font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-brand-primary">UI primitives / shadcn</motion.p>
      <motion.h2 id="shadcn-heading" variants={fadeUp} className="mt-3 max-w-[620px] text-[clamp(1.85rem,3.4vw,2.7rem)] font-semibold leading-[1.12] tracking-[-0.05em] text-foreground">
        A small set of primitives. Real source files.
      </motion.h2>
      <motion.p variants={fadeUp} className="mt-4 max-w-[620px] text-[13px] leading-relaxed text-muted sm:text-[14px]">
        shadcn/ui is available only with Tailwind CSS v4. The CLI writes only the components you select, plus the shared configuration and dependencies those components actually require.
      </motion.p>
    </motion.div>
  );
}
