"use client";

import { motion } from "motion/react";
import { SlidersHorizontal } from "lucide-react";
import { SectionEyebrow } from "@/components/shared/section-eyebrow";

/* ── Motion variants ─────────────────────────────────────── */

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.06, delayChildren: 0.05 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
};

const eyebrowIn = {
  hidden: { opacity: 0, x: -12 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
  },
};

/* ── Component ───────────────────────────────────────────── */

export function CapabilitiesHeader({ prefersReduced }) {
  return (
    <motion.div
      variants={stagger}
      initial={prefersReduced ? "visible" : "hidden"}
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      className="mb-9 text-center sm:mb-10 lg:mb-12"
    >
      {/* Eyebrow */}
      <SectionEyebrow icon={SlidersHorizontal} label="What shapes the output" variants={eyebrowIn} className="mb-5 justify-center" />

      {/* Headline — §61 */}
      <motion.h2
        id="capabilities-heading"
        variants={fadeUp}
        className="mx-auto max-w-2xl text-section-heading font-semibold leading-[1.08] tracking-[-0.05em] text-foreground"
      >
        Each choice maps to a real output.
      </motion.h2>

      {/* Supporting — §61 */}
      <motion.p
        variants={fadeUp}
        className="mx-auto mt-4 max-w-[600px] text-[13px] leading-relaxed text-muted sm:text-[14px]"
      >
        Packages, providers, configuration and source files all follow the options you select in the CLI.
      </motion.p>
    </motion.div>
  );
}
