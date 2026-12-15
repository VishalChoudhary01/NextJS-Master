"use client";

import { motion } from "motion/react";
import { BrandGradientText } from "@/components/shared/brand-gradient-text";

export function ValidationHeader({ prefersReduced }) {
  return (
    <motion.header
      initial={prefersReduced ? false : { opacity: 0, y: 6 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{
        duration: 0.38,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="mb-9 grid gap-5 sm:mb-11 lg:mb-12 lg:grid-cols-[minmax(0,1fr)_minmax(18rem,0.62fr)] lg:items-end lg:gap-12"
    >
      <div>
        <div className="mb-4 flex items-center gap-3">
          <span className="h-px w-7 bg-brand-primary" aria-hidden="true" />
          <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
            Validation and recovery · source audited
          </span>
        </div>
        <h2
          id="validation-heading"
          className="max-w-2xl text-section-heading font-semibold leading-[1.08] tracking-[-0.05em] text-foreground"
        >
          Validate the foundation<BrandGradientText>before promotion.</BrandGradientText>
        </h2>
      </div>
      <p className="max-w-lg text-[14px] leading-6 text-muted-foreground sm:text-[15px] lg:pb-1">
        Each project is built in temporary staging, checked against its selected architecture, and moved to the requested destination only after the production build and applicable quality gates pass.
      </p>
    </motion.header>
  );
}
