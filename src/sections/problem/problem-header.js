"use client";

import { motion } from "motion/react";
import { Wrench } from "lucide-react";
import { SectionEyebrow } from "@/components/shared/section-eyebrow";
import {
  sectionStagger,
  eyebrowReveal,
  headingReveal,
  paragraphReveal,
} from "@/lib/motion";

export function ProblemHeader({ prefersReduced }) {
  return (
    <motion.div
      variants={sectionStagger}
      initial={prefersReduced ? false : "hidden"}
      whileInView={prefersReduced ? undefined : "visible"}
      viewport={{ once: true, amount: 0.35 }}
      className="mb-10 max-w-3xl sm:mb-12 lg:mb-14"
    >
      <SectionEyebrow
        icon={Wrench}
        label="The setup work after create-next-app"
        variants={eyebrowReveal}
        className="mb-4"
      />

      <motion.h2
        id="problem-heading"
        variants={headingReveal}
        className="max-w-2xl text-section-heading font-semibold leading-[1.08] tracking-[-0.05em] text-foreground"
      >
        A new app gives you a start.
        <span className="text-muted"> Your project still needs its own setup.</span>
      </motion.h2>

      <motion.p
        variants={paragraphReveal}
        className="mt-5 max-w-2xl text-[14px] leading-7 text-muted sm:text-[15px]"
      >
        Before building features, you may still need to choose libraries, connect providers,
        adjust configuration and remove starter code—one step at a time.
      </motion.p>
    </motion.div>
  );
}
