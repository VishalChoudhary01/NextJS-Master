"use client";

import { motion } from "motion/react";
import { Workflow } from "lucide-react";
import { SectionEyebrow } from "@/components/shared/section-eyebrow";
import {
  sectionStagger,
  eyebrowReveal,
  headingReveal,
  paragraphReveal,
} from "@/lib/motion";

export function WorkflowHeader({ prefersReduced }) {
  return (
    <motion.div
      variants={sectionStagger}
      initial={prefersReduced ? false : "hidden"}
      whileInView={prefersReduced ? undefined : "visible"}
      viewport={{ once: true, amount: 0.3 }}
      className="mb-10 grid gap-5 sm:mb-12 sm:grid-cols-[minmax(0,1.2fr)_minmax(250px,0.8fr)] sm:items-end sm:gap-10 lg:mb-14 lg:gap-16"
    >
      <div>
        <SectionEyebrow
          icon={Workflow}
          label="How NextJS Master works"
          variants={eyebrowReveal}
          className="mb-4"
        />

        <motion.h2
          id="workflow-heading"
          variants={headingReveal}
          className="max-w-[720px] text-section-heading font-semibold leading-[1.08] tracking-[-0.05em] text-foreground"
        >
          From project choices to a validated Next.js app.
        </motion.h2>
      </div>

      <motion.p
        variants={paragraphReveal}
        className="max-w-[440px] text-[13px] leading-[1.8] text-muted sm:justify-self-end sm:text-[14px]"
      >
        Choose your project type, language and tools. NextJS Master builds the matching app
        in a temporary folder, runs the required checks, then moves it to your chosen destination.
      </motion.p>
    </motion.div>
  );
}
