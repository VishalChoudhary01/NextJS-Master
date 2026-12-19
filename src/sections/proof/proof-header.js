"use client";

import { motion } from "motion/react";
import { PlayCircle } from "lucide-react";
import { SectionEyebrow } from "@/components/shared/section-eyebrow";
import { BrandGradientText } from "@/components/shared/brand-gradient-text";
import {
  sectionStagger,
  eyebrowReveal,
  headingReveal,
  paragraphReveal,
} from "@/lib/motion";

export function ProofHeader({ prefersReduced }) {
  return (
    <motion.header
      variants={sectionStagger}
      initial={prefersReduced ? false : "hidden"}
      whileInView={prefersReduced ? undefined : "visible"}
      viewport={{ once: true, amount: 0.25 }}
      className="mb-9 flex flex-col gap-5 sm:mb-10 lg:mb-9 lg:flex-row lg:items-end lg:justify-between"
    >
      <div className="min-w-0">
        <SectionEyebrow
          icon={PlayCircle}
          label="The real CLI run"
          tone="inverse"
          variants={eyebrowReveal}
          className="mb-4"
        />

        <motion.h2
          id="real-run-title"
          variants={headingReveal}
          className="max-w-2xl text-section-heading font-semibold leading-[1.08] tracking-[-0.05em] text-foreground"
        >
          Watch NextJS Master{" "}
          <BrandGradientText>build a project.</BrandGradientText>
        </motion.h2>
      </div>

      <motion.p
        variants={paragraphReveal}
        className="max-w-md text-[14px] leading-6 text-muted sm:text-[15px] lg:pb-1"
      >
        Follow the real CLI prompts, package installation, project generation and validation. Use the steps beside the recording to jump to any part of the run.
      </motion.p>
    </motion.header>
  );
}
