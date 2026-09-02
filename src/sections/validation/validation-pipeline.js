"use client";

import { motion } from "motion/react";
import { CheckCircle2 } from "lucide-react";
import { pipelineSteps } from "./validation.data";
import { ValidationStep } from "./validation-step";

/* ── Component ───────────────────────────────────────────── */

export function ValidationPipeline({ prefersReduced }) {
  return (
    <motion.div
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: 0.06, delayChildren: 0.05 } },
      }}
      initial={prefersReduced ? "visible" : "hidden"}
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
      className="mx-auto max-w-2xl"
    >
      <div className="flex flex-col">
        {pipelineSteps.map((step, i) => (
          <ValidationStep
            key={step.label}
            step={step}
            index={i}
            isLast={i === pipelineSteps.length - 1}
            prefersReduced={prefersReduced}
          />
        ))}
      </div>

      {/* ── Ready state — §68, §69 ──────────── */}
      <motion.div
        variants={{
          hidden: { opacity: 0, y: 10 },
          visible: {
            opacity: 1,
            y: 0,
            transition: {
              duration: 0.4,
              ease: [0.22, 1, 0.36, 1],
              delay: 0.15 + pipelineSteps.length * 0.07,
            },
          },
        }}
        initial={prefersReduced ? "visible" : "hidden"}
        whileInView="visible"
        viewport={{ once: true, amount: 0.5 }}
        className="mt-6 flex items-center justify-center gap-2 rounded-lg border border-brand-verified/20 bg-brand-verified/[0.04] px-4 py-3"
      >
        <CheckCircle2 size={16} className="text-brand-verified" />
        <span className="text-[13px] font-semibold text-brand-verified">
          Ready to build
        </span>
      </motion.div>
    </motion.div>
  );
}
