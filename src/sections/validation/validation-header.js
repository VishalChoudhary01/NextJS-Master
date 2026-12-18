"use client";

import { motion } from "motion/react";
import { ShieldCheck } from "lucide-react";
import { SectionEyebrow } from "@/components/shared/section-eyebrow";
import { BrandGradientText } from "@/components/shared/brand-gradient-text";

const headerReveal = {
  hidden: { opacity: 0, y: 6 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.38, ease: [0.22, 1, 0.36, 1] } },
};
const eyebrowIn = {
  hidden: { opacity: 0, x: -5 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.34, ease: [0.22, 1, 0.36, 1] } },
};

export function ValidationHeader({ prefersReduced }) {
  return (
    <motion.header
      initial={prefersReduced ? "visible" : "hidden"}
      whileInView="visible"
      viewport={{ once: true, amount: 0.25 }}
      variants={headerReveal}
      className="mb-9 grid gap-5 sm:mb-11 lg:mb-12 lg:grid-cols-[minmax(0,1fr)_minmax(18rem,0.62fr)] lg:items-end lg:gap-12"
    >
      <div>
        <SectionEyebrow icon={ShieldCheck} label="Build checks before delivery" variants={eyebrowIn} className="mb-4" />
        <h2
          id="validation-heading"
          className="max-w-2xl text-section-heading font-semibold leading-[1.08] tracking-[-0.05em] text-foreground"
        >
          Your project is checked<BrandGradientText> before it is handed over.</BrandGradientText>
        </h2>
      </div>
      <p className="max-w-lg text-[14px] leading-6 text-muted-foreground sm:text-[15px] lg:pb-1">
        NextJS Master builds your app in a temporary folder, checks the generated files and runs a production build. TypeScript and your selected lint checks run when applicable. Only a successful project is moved to your chosen destination.
      </p>
    </motion.header>
  );
}
