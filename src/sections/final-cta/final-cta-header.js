"use client";

import { motion } from "motion/react";
import { AnimatedNumber } from "@/components/common/animated-number";

/* -- Motion ------------------------------------------------ */

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.06, delayChildren: 0.05 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
  },
};

const eyebrowIn = {
  hidden: { opacity: 0, y: 8 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] },
  },
};

/* -- Component --------------------------------------------- */

export function FinalCtaHeader({ prefersReduced, npmVersion, downloadCount }) {
  return (
    <motion.div
      variants={stagger}
      initial={prefersReduced ? "visible" : "hidden"}
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      className="flex flex-col items-center text-center"
    >
      {/* Eyebrow */}
      <motion.div
        variants={eyebrowIn}
        className="mb-5 flex items-center justify-center gap-3"
      >
        <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-muted/60">
          Get started
        </span>
      </motion.div>

      {/* Headline — §75 */}
      <motion.h2
        id="cta-heading"
        variants={fadeUp}
        className="mx-auto max-w-2xl text-xl font-bold leading-[1.25] tracking-[-0.01em] text-foreground sm:text-4xl md:text-[2.5rem] lg:text-[2.75rem]"
      >
        Your next project shouldn&apos;t start<br className="hidden sm:block" /> with cleanup.
      </motion.h2>

      {/* Copy — §75 */}
      <motion.p
        variants={fadeUp}
        className="mx-auto mt-5 max-w-lg text-base leading-relaxed text-muted sm:text-lg"
      >
        Define what you need. Generate the foundation. Start building.
      </motion.p>

      {/* Trust signal — §76 */}
      <motion.div
        variants={fadeUp}
        className="mt-6 flex items-center gap-2.5 text-[13px] text-muted"
        role="status"
        aria-label={
          downloadCount != null
            ? `Published on npm with ${downloadCount.toLocaleString("en-US")} downloads this month`
            : "Published on npm"
        }
      >
        <span className="flex items-center gap-1.5">
          <span className="inline-block size-1.5 rounded-full bg-brand-verified" aria-hidden="true" />
          <span>Published on npm</span>
        </span>
        {npmVersion && (
          <span className="inline-flex items-center gap-1.5 rounded border border-border/60 bg-surface-raised px-2 py-0.5 text-[11px] font-medium tabular-nums text-foreground/70 sm:hidden">
            v{npmVersion}
          </span>
        )}
        {downloadCount != null && downloadCount > 0 && (
          <span className="flex items-center gap-1.5">
            <span className="text-border" aria-hidden="true">&middot;</span>
            <AnimatedNumber value={downloadCount} className="tabular-nums" />
            <span>downloads this month</span>
          </span>
        )}
      </motion.div>
    </motion.div>
  );
}
