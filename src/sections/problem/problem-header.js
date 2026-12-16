"use client";

import { motion } from "motion/react";
import { Wrench } from "lucide-react";
import { SectionEyebrow } from "@/components/shared/section-eyebrow";

const stagger = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.07, delayChildren: 0.04 },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.44, ease: [0.22, 1, 0.36, 1] },
  },
};

const eyebrowIn = {
  hidden: { opacity: 0, x: -8 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.38, ease: [0.22, 1, 0.36, 1] },
  },
};

export function ProblemHeader({ prefersReduced }) {
  return (
    <motion.div
      variants={stagger}
      initial={prefersReduced ? "visible" : "hidden"}
      whileInView="visible"
      viewport={{ once: true, amount: 0.35 }}
      className="mb-10 max-w-3xl sm:mb-12 lg:mb-14"
    >
      <SectionEyebrow icon={Wrench} label="The work before the work" variants={eyebrowIn} className="mb-4" />

      <motion.h2
        id="problem-heading"
        variants={fadeUp}
        className="max-w-2xl text-section-heading font-semibold leading-[1.08] tracking-[-0.05em] text-foreground"
      >
        A fresh app is only the starting point.
        <span className="text-muted"> The setup work comes next.</span>
      </motion.h2>

      <motion.p
        variants={fadeUp}
        className="mt-5 max-w-2xl text-[14px] leading-7 text-muted sm:text-[15px]"
      >
        Before the first feature, you may still need to trim dependencies,
        remove starter files, and align the configuration with your project.
      </motion.p>
    </motion.div>
  );
}
