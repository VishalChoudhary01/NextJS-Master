"use client";

import { motion } from "motion/react";
import { PlayCircle } from "lucide-react";
import { SectionEyebrow } from "@/components/shared/section-eyebrow";
import { BrandGradientText } from "@/components/shared/brand-gradient-text";

const eyebrowIn = {
  hidden: { opacity: 0, x: -5 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.36, ease: [0.22, 1, 0.36, 1] } },
};

export function ProofHeader({ prefersReduced }) {
  return (
    <motion.header
      initial={prefersReduced ? "visible" : "hidden"}
      whileInView="visible"
      viewport={{ once: true, amount: 0.25 }}
      variants={{
        hidden: { opacity: 0, y: 10 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.48, ease: [0.22, 1, 0.36, 1] },
        },
      }}
      className="mb-9 flex flex-col gap-5 sm:mb-10 lg:mb-9 lg:flex-row lg:items-end lg:justify-between"
    >
      <div className="min-w-0">
        <SectionEyebrow icon={PlayCircle} label="The real CLI run" tone="inverse" variants={eyebrowIn} className="mb-4" />

        <h2
          id="real-run-title"
          className="max-w-2xl text-section-heading font-semibold leading-[1.08] tracking-[-0.05em] text-foreground"
        >
          See the generator
          {" "}<BrandGradientText>at work.</BrandGradientText>
        </h2>
      </div>

      <p className="max-w-md text-[14px] leading-6 text-[#B6B1A4] sm:text-[15px] lg:pb-1">
        One continuous recording, from the first project prompt through
        installation, generation and the resulting app architecture. Choose a
        chapter to jump straight to that moment.
      </p>
    </motion.header>
  );
}
