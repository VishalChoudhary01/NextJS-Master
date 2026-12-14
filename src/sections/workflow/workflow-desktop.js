"use client";

import { useRef } from "react";
import { motion, useInView } from "motion/react";
import { Check } from "lucide-react";
import { workflow } from "./workflow.data";

function WorkflowItem({ step, isLast, prefersReduced }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.65 });
  const Icon = step.icon;

  return (
    <div ref={ref} className="relative flex min-w-0 flex-col items-center text-center">
      {!isLast ? (
        <div className="absolute left-[calc(50%+19px)] right-[-50%] top-[18px] hidden h-px bg-border xl:block" aria-hidden="true">
          <motion.span
            className="block h-full origin-left bg-brand-primary"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: inView ? 1 : 0 }}
            transition={{ duration: prefersReduced ? 0 : 0.38, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          />
        </div>
      ) : null}

      <div className="wizard-progress-panel relative z-10 flex size-[38px] items-center justify-center rounded-[4px] text-brand-primary" data-active={inView} data-complete={inView}>
        {inView ? (
          <motion.span initial={prefersReduced ? false : { opacity: 0, scale: 0.75 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: prefersReduced ? 0 : 0.18 }}>
            <Check size={15} aria-hidden="true" />
          </motion.span>
        ) : (
          <span className="font-mono text-[10px] font-semibold tabular-nums">{step.number}</span>
        )}
      </div>

      <h3 className="mt-3 max-w-[150px] text-[12px] font-semibold leading-snug text-foreground">{step.label}</h3>
      <p className="mt-1 max-w-[160px] text-[10px] leading-relaxed text-muted">{step.detail}</p>
    </div>
  );
}

export function WorkflowDesktop({ prefersReduced }) {
  return (
    <div className="hidden xl:grid xl:grid-cols-7 xl:gap-3">
      {workflow.map((step, index) => (
        <WorkflowItem key={step.id} step={step} isLast={index === workflow.length - 1} prefersReduced={prefersReduced} />
      ))}
    </div>
  );
}
