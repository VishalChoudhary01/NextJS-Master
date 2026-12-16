"use client";

import { motion } from "motion/react";
import {
  conditionalChecks,
  alwaysCheck,
  pipelineSteps,
  promotionStep,
} from "./validation.data";
import { ValidationStep } from "./validation-step";

export function ValidationPipeline({
  prefersReduced,
  recoveryPoints = [],
}) {
  return (
    <motion.div
      initial={prefersReduced ? false : { opacity: 0, y: 5 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.42,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="overflow-hidden rounded-[4px] border border-border-strong bg-border/70"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 bg-surface-raised px-5 py-4 sm:px-7">
        <div>
          <p className="text-[9px] font-semibold uppercase tracking-[0.17em] text-brand-primary">
            Execution path
          </p>
          <h3 className="mt-1 text-[15px] font-semibold tracking-[-0.02em] text-foreground">
            From preflight to a validated project
          </h3>
        </div>
        <span className="font-mono text-[9px] uppercase tracking-[0.1em] text-muted-foreground">
          Temporary staging · 04 moments
        </span>
      </div>

      <div className="grid grid-cols-1 gap-px bg-border/70 sm:grid-cols-2 lg:grid-cols-4">
        {pipelineSteps.map((step, index) => (
          <ValidationStep
            key={step.number}
            step={step}
            index={index}
            prefersReduced={prefersReduced}
          />
        ))}
      </div>

      <div className="grid grid-cols-1 gap-px bg-border/70 lg:grid-cols-2">
        <section
          aria-labelledby="validation-gates-heading"
          className="min-w-0 bg-surface-raised px-5 py-6 sm:px-7 sm:py-7"
        >
          <div className="mb-5">
            <p className="text-[9px] font-semibold uppercase tracking-[0.17em] text-brand-primary">
              Configuration-dependent checks
            </p>
            <h3
              id="validation-gates-heading"
              className="mt-2 text-[18px] font-semibold tracking-[-0.03em] text-foreground"
            >
              Conditional gates
            </h3>
            <p className="mt-2 max-w-xl text-[12px] leading-[1.7] text-muted-foreground sm:text-[13px]">
              The production build is universal. Language and code-quality commands follow the options selected for the project.
            </p>
          </div>

          <div className="border-l-2 border-brand-primary/45 py-1 pl-4">
            <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
              <h4 className="text-[13px] font-semibold text-foreground">
                {alwaysCheck.label}
              </h4>
              <span className="font-mono text-[9px] uppercase tracking-[0.08em] text-brand-primary">
                {alwaysCheck.condition}
              </span>
            </div>
            <p className="mt-1 text-[11px] leading-[1.65] text-muted-foreground sm:text-[12px]">
              {alwaysCheck.detail}
            </p>
          </div>

          <div className="mt-5">
            {conditionalChecks.map((check, index) => (
              <motion.article
                key={check.label}
                initial={prefersReduced ? false : { opacity: 0, y: 4 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.3,
                  delay: prefersReduced ? 0 : index * 0.045,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="border-t border-border/70 py-3.5 first:pt-3"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                  <h4 className="text-[12px] font-semibold text-foreground sm:text-[13px]">
                    {check.label}
                  </h4>
                  <span className="text-[10px] text-muted-foreground">
                    {check.condition}
                  </span>
                </div>
                <p className="mt-1 text-[11px] leading-[1.65] text-muted-foreground sm:text-[12px]">
                  {check.detail}
                </p>
              </motion.article>
            ))}
          </div>
        </section>

        <section
          aria-labelledby="validation-recovery-heading"
          className="min-w-0 bg-surface-raised px-5 py-6 sm:px-7 sm:py-7"
        >
          <div className="mb-5">
            <p className="text-[9px] font-semibold uppercase tracking-[0.17em] text-brand-primary">
              When a run cannot complete
            </p>
            <h3
              id="validation-recovery-heading"
              className="mt-2 text-[18px] font-semibold tracking-[-0.03em] text-foreground"
            >
              Failure and recovery
            </h3>
          </div>

          <div>
            {recoveryPoints.map((point, index) => (
              <motion.article
                key={point.label}
                initial={prefersReduced ? false : { opacity: 0, y: 4 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.3,
                  delay: prefersReduced ? 0 : index * 0.05,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="border-t border-border/70 py-4 first:border-t-0 first:pt-0 last:pb-0"
              >
                <p className="text-[9px] font-semibold uppercase tracking-[0.11em] text-muted-foreground">
                  {point.label}
                </p>
                <h4 className="mt-1.5 text-[13px] font-semibold leading-[1.45] text-foreground">
                  {point.title}
                </h4>
                <p className="mt-1.5 text-[11px] leading-[1.7] text-muted-foreground sm:text-[12px]">
                  {point.description}
                </p>
              </motion.article>
            ))}
          </div>
        </section>
      </div>

      <footer className="flex flex-col gap-3 border-t border-border-strong bg-surface px-5 py-5 sm:flex-row sm:items-center sm:gap-5 sm:px-7 sm:py-6">
        <span
          aria-hidden="true"
          className="h-8 w-[3px] shrink-0 rounded-full bg-brand-primary"
        />
        <div className="min-w-0">
          <p className="text-[9px] font-semibold uppercase tracking-[0.17em] text-brand-primary">
            Promotion rule
          </p>
          <h3 className="mt-1 text-[14px] font-semibold text-foreground sm:text-[15px]">
            {promotionStep.label}
          </h3>
          <p className="mt-1 text-[11px] leading-[1.7] text-muted-foreground sm:text-[12px]">
            {promotionStep.note}
          </p>
        </div>
      </footer>
    </motion.div>
  );
}
