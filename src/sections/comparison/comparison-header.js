"use client";

import { motion } from "motion/react";
import { GitCompareArrows } from "lucide-react";
import { SectionEyebrow } from "@/components/shared/section-eyebrow";
import {
  sectionStagger,
  eyebrowReveal,
  headingReveal,
  paragraphReveal,
} from "@/lib/motion";

export function ComparisonHeader({ prefersReduced }) {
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
          icon={GitCompareArrows}
          label="Manual setup vs NextJS Master"
          variants={eyebrowReveal}
          className="mb-4"
        />

        <motion.h2
          id="comparison-heading"
          variants={headingReveal}
          className="max-w-[720px] text-section-heading font-semibold leading-[1.08] tracking-[-0.05em] text-foreground"
        >
          Skip repetitive setup. Start with the project you described.
        </motion.h2>
      </div>

      <motion.p
        variants={paragraphReveal}
        className="max-w-[420px] text-[13px] leading-[1.8] text-muted sm:justify-self-end sm:text-[14px]"
      >
        With a conventional starter, you make the setup decisions and wire everything together yourself.
        NextJS Master collects those choices first, then generates the matching structure and integrations.
      </motion.p>
    </motion.div>
  );
}
