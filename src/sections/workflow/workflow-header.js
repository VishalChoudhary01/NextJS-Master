"use client";

import { motion } from "motion/react";
import { Workflow } from "lucide-react";
import { SectionEyebrow } from "@/components/shared/section-eyebrow";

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
        <SectionEyebrow icon={Workflow} label="How NextJS Master works" variants={fadeUp} className="mb-4" />

        <motion.h2
          id="workflow-heading"
          variants={fadeUp}
          className="max-w-[720px] text-section-heading font-semibold leading-[1.08] tracking-[-0.05em] text-foreground"
        >
          From project choices to a validated Next.js app.
        </motion.h2>
      </div>

      <motion.p
        variants={fadeUp}
        className="max-w-[440px] text-[13px] leading-[1.8] text-muted sm:justify-self-end sm:text-[14px]"
      >
        Choose your project type, language and tools. NextJS Master builds the matching app
        in a temporary folder, runs the required checks, then moves it to your chosen destination.
      </motion.p>
    </motion.div>
  );
}
