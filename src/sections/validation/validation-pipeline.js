"use client";

import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import {
  conditionalChecks,
  pipelineSteps,
  promotionStep,
} from "./validation.data";
import { ValidationStep } from "./validation-step";

export function ValidationPipeline({ prefersReduced }) {
  return (
    <div className="grid gap-9 lg:grid-cols-[minmax(0,1fr)_minmax(18rem,0.68fr)] lg:gap-12">
      <div className="min-w-0">
        <div className="mb-2 flex items-center justify-between gap-4 border-b border-border-strong pb-3">
          <h3 className="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
            Execution path
          </h3>
          <span className="font-mono text-[10px] text-muted-foreground">
            NEXTJS-MASTER-SETUP
          </span>
        </div>

        <div>
          {pipelineSteps.map((step, index) => (
            <ValidationStep
              key={step.label}
              step={step}
              index={index}
              prefersReduced={prefersReduced}
            />
          ))}
        </div>
      </div>

      <motion.aside
        initial={prefersReduced ? "visible" : "hidden"}
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={{
          hidden: { opacity: 0, y: 8 },
          visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.42, delay: prefersReduced ? 0 : 0.12 },
          },
        }}
        className="min-w-0 border-y border-border-strong py-4 lg:border-l lg:border-r-0 lg:border-y-0 lg:py-0 lg:pl-7"
      >
        <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-brand-primary">
          Conditional gates
        </p>
        <h3 className="mt-3 text-[18px] font-semibold tracking-[-0.025em] text-foreground">
          Checks follow the choices.
        </h3>
        <p className="mt-2 text-[12px] leading-[1.7] text-muted-foreground sm:text-[13px]">
          The production build runs for every project. These additional checks
          are added only when the selected configuration calls for them.
        </p>

        <div className="mt-5">
          {conditionalChecks.map((check, index) => (
            <div
              key={check.label}
              className="border-t border-border/70 py-3.5 first:border-t-0 first:pt-0"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                <h4 className="text-[13px] font-semibold text-foreground">
                  {check.label}
                </h4>
                <span className="text-[10px] text-muted-foreground">
                  {check.condition}
                </span>
              </div>
              <p className="mt-1 text-[11px] leading-[1.6] text-muted-foreground sm:text-[12px]">
                {check.detail}
              </p>
            </div>
          ))}
        </div>
      </motion.aside>

      <motion.div
        initial={prefersReduced ? "visible" : "hidden"}
        whileInView="visible"
        viewport={{ once: true, amount: 0.35 }}
        variants={{
          hidden: { opacity: 0, y: 8 },
          visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.42, delay: prefersReduced ? 0 : 0.08 },
          },
        }}
        className="flex min-w-0 flex-col gap-3 border-t border-brand-primary/35 pt-5 sm:flex-row sm:items-center sm:gap-5 lg:col-span-2"
      >
        <span className="flex size-9 shrink-0 items-center justify-center rounded-[4px] bg-brand-primary/10 text-brand-primary">
          <ArrowRight size={17} strokeWidth={1.8} aria-hidden="true" />
        </span>
        <div className="min-w-0 flex-1">
          <h3 className="text-[14px] font-semibold text-foreground sm:text-[15px]">
            {promotionStep.label}
          </h3>
          <p className="mt-1 text-[12px] leading-[1.7] text-muted-foreground sm:text-[13px]">
            {promotionStep.note}
          </p>
        </div>
        <span className="shrink-0 font-mono text-[9px] uppercase tracking-[0.14em] text-brand-primary">
          After validation
        </span>
      </motion.div>
    </div>
  );
}
