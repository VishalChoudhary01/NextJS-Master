"use client";

import { motion } from "motion/react";
import { Blocks } from "lucide-react";
import { SectionEyebrow } from "@/components/shared/section-eyebrow";
import {
  sectionStagger,
  eyebrowReveal,
  headingReveal,
  paragraphReveal,
} from "@/lib/motion";

export function ShadcnHeader({ prefersReduced }) {
  return (
    <motion.div
      variants={sectionStagger}
      initial={prefersReduced ? false : "hidden"}
      whileInView={prefersReduced ? undefined : "visible"}
      viewport={{ once: true, amount: 0.3 }}
      className="mb-8 grid max-w-none gap-x-12 gap-y-4 sm:mb-10 lg:grid-cols-[minmax(0,1fr)_minmax(270px,0.72fr)] lg:items-end lg:gap-y-5"
    >
      <motion.div variants={paragraphReveal} className="min-w-0">
        <SectionEyebrow
          icon={Blocks}
          label="Optional shadcn/ui components"
          tone="accent"
          variants={eyebrowReveal}
          className="mb-3"
        />
        <motion.h2
          id="shadcn-heading"
          variants={headingReveal}
          className="mt-3 max-w-[620px] text-section-heading font-semibold leading-[1.08] tracking-[-0.05em] text-foreground"
        >
          Choose the UI components your project actually needs.
        </motion.h2>
      </motion.div>

      <motion.p
        variants={paragraphReveal}
        className="max-w-[570px] text-[12px] leading-[1.8] text-muted sm:text-[13px] lg:justify-self-end"
      >
        When you choose Tailwind CSS v4, NextJS Master can generate selected shadcn/ui components with their shared setup and only the dependencies those components require.
      </motion.p>
    </motion.div>
  );
}
