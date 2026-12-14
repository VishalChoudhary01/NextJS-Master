"use client";

import { useRef } from "react";
import { motion, useInView } from "motion/react";
import { Check } from "lucide-react";
import { workflow } from "./workflow.data";

function AnimateNumberToCheck({ completed, number, prefersReduced }) {
  return (
    <span className="relative inline-flex size-4 items-center justify-center">
      <motion.span
        initial={false}
        animate={completed ? { opacity: 0, scale: 0.8 } : { opacity: 1, scale: 1 }}
        transition={{ duration: prefersReduced ? 0 : 0.14 }}
        className="absolute font-mono text-[10px] font-semibold"
      >
        {number}
      </motion.span>
      <motion.span
        initial={false}
        animate={completed ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
        transition={{ duration: prefersReduced ? 0 : 0.16, delay: completed ? 0.08 : 0 }}
        className="absolute"
      >
        <Check size={14} aria-hidden="true" />
      </motion.span>
    </span>
  );
}

function MobileWorkflowStep({ step, isLast, prefersReduced }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });

  return (
    <div ref={ref} className="relative flex items-start gap-4 pb-6 last:pb-0">
      {!isLast ? (
        <div className="absolute bottom-0 left-[18px] top-[37px] w-px bg-border" aria-hidden="true">
          <motion.span
            className="block h-full w-full origin-top bg-brand-primary"
            initial={{ scaleY: 0 }}
            animate={{ scaleY: inView ? 1 : 0 }}
            transition={{ duration: prefersReduced ? 0 : 0.42, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          />
        </div>
      ) : null}

      <div className="wizard-progress-panel relative z-10 flex size-[36px] shrink-0 items-center justify-center text-brand-primary" data-active={inView} data-complete={inView}>
        <AnimateNumberToCheck completed={inView} number={step.number} prefersReduced={prefersReduced} />
      </div>

      <div className="min-w-0 pt-0.5">
        <h3 className="text-[13px] font-semibold text-foreground">{step.label}</h3>
        <p className="mt-1 max-w-[440px] text-[11px] leading-relaxed text-muted">{step.detail}</p>
      </div>
    </div>
  );
}

export function WorkflowMobile({ prefersReduced }) {
  return (
    <div className="mx-auto max-w-[640px] xl:hidden">
      {workflow.map((step, index) => (
        <MobileWorkflowStep key={step.id} step={step} isLast={index === workflow.length - 1} prefersReduced={prefersReduced} />
      ))}
    </div>
  );
}
