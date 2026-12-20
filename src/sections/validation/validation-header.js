"use client";

import { motion } from "motion/react";
import { ShieldCheck } from "lucide-react";
import { SectionEyebrow } from "@/components/shared/section-eyebrow";
import { BrandGradientText } from "@/components/shared/brand-gradient-text";
import {
  sectionStagger,
  eyebrowReveal,
  headingReveal,
  paragraphReveal,
} from "@/lib/motion";

export function ValidationHeader({ prefersReduced }) {
  return (
    <motion.header
      variants={sectionStagger}
      initial={prefersReduced ? false : "hidden"}
      whileInView={prefersReduced ? undefined : "visible"}
      viewport={{ once: true, amount: 0.25 }}
      className="mb-9 grid gap-5 sm:mb-11 lg:mb-12 lg:grid-cols-[minmax(0,1fr)_minmax(18rem,0.62fr)] lg:items-end lg:gap-12"
    >
      <div>
        <SectionEyebrow
          icon={ShieldCheck}
          label="Build checks before delivery"
          variants={eyebrowReveal}
          className="mb-4"
        />
        <motion.h2
          id="validation-heading"
          variants={headingReveal}
          className="max-w-2xl text-section-heading font-semibold leading-[1.08] tracking-[-0.05em] text-foreground"
        >
          Your project is checked
          <BrandGradientText> before it is handed over.</BrandGradientText>
        </motion.h2>
      </div>
      <motion.p
        variants={paragraphReveal}
        className="max-w-lg text-[14px] leading-6 text-muted-foreground sm:text-[15px] lg:pb-1"
      >
        NextJS Master builds your app in a temporary folder, checks the generated files and runs a production build. TypeScript and your selected lint checks run when applicable. Only a successful project is moved to your chosen destination.
      </motion.p>
    </motion.header>
  );
}
