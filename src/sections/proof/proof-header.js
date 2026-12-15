"use client";

import { motion } from "motion/react";
import { BrandGradientText } from "@/components/shared/brand-gradient-text";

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
        <div className="mb-4 flex items-center gap-3">
          <span className="h-px w-7 bg-[#C39A43]" aria-hidden="true" />
          <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#C6A85E]">
            The real CLI run
          </span>
        </div>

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
