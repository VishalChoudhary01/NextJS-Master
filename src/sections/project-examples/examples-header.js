"use client";

import { motion } from "motion/react";
import { PanelsTopLeft } from "lucide-react";
import { SectionEyebrow } from "@/components/shared/section-eyebrow";

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.065, delayChildren: 0.035 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 8 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
  },
};

export function ExamplesHeader({ prefersReduced }) {
  return (
    <motion.div
      variants={stagger}
      initial={prefersReduced ? "visible" : "hidden"}
      whileInView="visible"
      viewport={{ once: true, amount: 0.28 }}
      className="mb-7 max-w-[760px] sm:mb-8 lg:mb-9"
    >
      <SectionEyebrow icon={PanelsTopLeft} label="See what gets generated" tone="accent" variants={fadeUp} className="mb-3" />

      <motion.h2
        id="examples-heading"
        variants={fadeUp}
        className="text-section-heading font-semibold leading-[1.08] tracking-[-0.05em] text-foreground"
      >
        See the files behind three different Next.js projects.
      </motion.h2>

      <motion.p
        variants={fadeUp}
        className="mt-3 max-w-[620px] text-[12px] leading-[1.75] text-muted sm:text-[13px]"
      >
        Explore the routes, components, providers and configuration NextJS Master creates for a landing page, a website and a dashboard.
      </motion.p>
    </motion.div>
  );
}
