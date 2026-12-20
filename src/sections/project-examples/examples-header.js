"use client";

import { motion } from "motion/react";
import { PanelsTopLeft } from "lucide-react";
import { SectionEyebrow } from "@/components/shared/section-eyebrow";
import {
  sectionStagger,
  eyebrowReveal,
  headingReveal,
  paragraphReveal,
} from "@/lib/motion";

export function ExamplesHeader({ prefersReduced }) {
  return (
    <motion.div
      variants={sectionStagger}
      initial={prefersReduced ? false : "hidden"}
      whileInView={prefersReduced ? undefined : "visible"}
      viewport={{ once: true, amount: 0.28 }}
      className="mb-7 max-w-[760px] sm:mb-8 lg:mb-9"
    >
      <SectionEyebrow
        icon={PanelsTopLeft}
        label="See what gets generated"
        tone="accent"
        variants={eyebrowReveal}
        className="mb-3"
      />

      <motion.h2
        id="examples-heading"
        variants={headingReveal}
        className="text-section-heading font-semibold leading-[1.08] tracking-[-0.05em] text-foreground"
      >
        See the files behind three different Next.js projects.
      </motion.h2>

      <motion.p
        variants={paragraphReveal}
        className="mt-3 max-w-[620px] text-[12px] leading-[1.75] text-muted sm:text-[13px]"
      >
        Explore the routes, components, providers and configuration NextJS Master creates for a landing page, a website and a dashboard.
      </motion.p>
    </motion.div>
  );
}
