"use client";

import { motion } from "motion/react";
import { Logo } from "@/components/shared/logo";

export function FooterBrand({ variants, className = "" }) {
  return (
    <motion.div
      variants={variants}
      className={
        "flex max-w-[320px] flex-col items-start gap-3.5 " + className
      }
    >
      <Logo size="default" inverse />
      <p className="max-w-[290px] text-left text-[12px] leading-[1.8] text-[#B6B1A4]">
        Generate a Next.js app around your choices. Pick the project structure,
        language, styling and tools, then start with a codebase built for your work.
      </p>

      <span className="mt-1 inline-flex items-center gap-2 font-mono text-[8px] font-medium uppercase tracking-[0.18em] text-[#9B8B68]">
        <span className="size-1.5 rounded-full bg-[#A17A27]" aria-hidden="true" />
        Choose first · build with intent
      </span>
    </motion.div>
  );
}
