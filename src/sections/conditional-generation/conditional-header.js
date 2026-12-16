"use client";

import { motion } from "motion/react";
import { GitBranch } from "lucide-react";
import { SectionEyebrow } from "@/components/shared/section-eyebrow";
import { BrandGradientText } from "@/components/shared/brand-gradient-text";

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

export function ConditionalHeader({ prefersReduced }) {
  return (
    <motion.div
      variants={stagger}
      initial={prefersReduced ? "visible" : "hidden"}
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      className="mb-14 text-center sm:mb-12 md:mb-14 lg:mb-16"
    >
      {/* Eyebrow — §49 */}
      <SectionEyebrow icon={GitBranch} label="Conditional generation" tone="decision" variants={eyebrowIn} className="mb-5 justify-center" />

      {/* Headline — §49 */}
      <motion.h2
        id="conditional-heading"
        variants={fadeUp}
        className="mx-auto max-w-2xl text-section-heading font-semibold leading-[1.08] tracking-[-0.05em] text-foreground"
      >
        Every choice has{" "}
        <BrandGradientText>a consequence.</BrandGradientText>
      </motion.h2>

      {/* Copy — §49 */}
      <motion.p
        variants={fadeUp}
        className="mx-auto mt-6 max-w-lg text-base leading-relaxed text-muted sm:text-lg"
      >
        Architecture follows decisions. Select a capability and see how the
        generated foundation adapts.
      </motion.p>
    </motion.div>
  );
}
