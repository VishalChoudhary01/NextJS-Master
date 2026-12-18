"use client";

import { motion } from "motion/react";
import { ShieldAlert } from "lucide-react";
import { SectionEyebrow } from "@/components/shared/section-eyebrow";

const headerReveal = {
  hidden: { opacity: 0, y: 8 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.44, ease: [0.22, 1, 0.36, 1] } },
};
const eyebrowIn = {
  hidden: { opacity: 0, x: -5 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.34, ease: [0.22, 1, 0.36, 1] } },
};

export function ReliabilityHeader({ prefersReduced }) {
  return (
    <motion.header
      initial={prefersReduced ? "visible" : "hidden"}
      whileInView="visible"
      viewport={{ once: true, amount: 0.25 }}
      variants={headerReveal}
      className="grid gap-4 lg:grid-cols-[minmax(0,0.9fr)_minmax(18rem,0.6fr)] lg:items-end lg:gap-12"
    >
      <div>
        <SectionEyebrow icon={ShieldAlert} label="Failure handling" variants={eyebrowIn} className="mb-4" />

        <h2
          id="reliability-heading"
          className="max-w-2xl text-section-heading font-semibold leading-[1.08] tracking-[-0.05em] text-foreground"
        >
          If generation fails, your project folder stays untouched.
        </h2>
      </div>

      <p className="max-w-lg text-[14px] leading-6 text-muted-foreground sm:text-[15px] lg:pb-1">
        NextJS Master works in a temporary folder first. If generation or validation fails, it attempts to clean up that temporary output. If the final move fails after successful checks, it keeps the complete project available and tells you how to move it yourself.
      </p>
    </motion.header>
  );
}
