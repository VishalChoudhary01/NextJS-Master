"use client";

import { motion } from "motion/react";
import { Logo } from "@/components/shared/logo";

export function FooterBrand({ prefersReduced }) {
  return (
    <motion.div
      initial={prefersReduced ? false : { opacity: 0, y: 6 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
      className="flex max-w-[300px] flex-col items-start gap-3"
    >
      <Logo size="default" inverse />
      <p className="max-w-[280px] text-left text-[12px] leading-[1.75] text-[#B6B1A4]">
        A condition-driven Next.js generator. Choose the stack and structure
        first; generate only the architecture your project needs.
      </p>
    </motion.div>
  );
}
