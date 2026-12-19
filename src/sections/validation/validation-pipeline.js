"use client";

import { useRef } from "react";
import { CheckCircle2 } from "lucide-react";
import { motion, useInView } from "motion/react";
import {
  conditionalChecks,
  alwaysCheck,
  pipelineSteps,
  promotionStep,
} from "./validation.data";
import { ValidationStep } from "./validation-step";
import {
  cardReveal,
  eyebrowReveal,
  headingReveal,
  listItemReveal,
  paragraphReveal,
  sceneReveal,
  sectionStagger,
  shortListStagger,
  motionEase,
} from "@/lib/motion";

export function ValidationPipeline({
  prefersReduced,
  recoveryPoints = [],
}) {
  const borderRef = useRef(null);
  const borderIsInView = useInView(borderRef, { amount: 0.2 });
  const reduceMotion = Boolean(prefersReduced);

  return (
    <motion.div
      ref={borderRef}
      initial={reduceMotion ? false : "hidden"}
      whileInView={reduceMotion ? undefined : "visible"}
      viewport={{ once: true, amount: 0.12 }}
      variants={sceneReveal}
      className="relative isolate overflow-hidden rounded-[5px] bg-border-strong/85 p-px shadow-[0_14px_32px_-24px_rgba(20,19,15,0.24),inset_0_1px_0_rgba(255,255,255,0.045)] dark:shadow-[0_16px_36px_-24px_rgba(0,0,0,0.42),inset_0_1px_0_rgba(255,255,255,0.035)]"
    >
      {!reduceMotion ? (
        <motion.div
          aria-hidden="true"
          initial={{ left: "50%", top: "0%" }}
          animate={
            borderIsInView
              ? {
                  left: ["50%", "100%", "100%", "100%", "50%", "0%", "0%", "0%", "50%"],
                  top: ["0%", "0%", "50%", "100%", "100%", "100%", "50%", "0%", "0%"],
                }
              : { left: "50%", top: "0%" }
          }
          transition={
            borderIsInView
              ? {
                  duration: 12,
                  ease: [0.37, 0, 0.63, 1],
                  repeat: Infinity,
                }
              : { duration: 0.2, ease: motionEase }
          }
          className="pointer-events-none absolute left-1/2 top-0 z-0 size-[220px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle_at_center,rgba(235,196,93,0.98)_0%,rgba(195,154,67,0.55)_27%,rgba(195,154,67,0.14)_54%,transparent_72%)] opacity-90"
        />
      ) : null}

      <div className="relative z-10 overflow-hidden rounded-[4px] bg-border/70">
        <motion.header variants={sectionStagger} className="grid grid-cols-1 gap-3 bg-surface-raised px-5 py-4 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end sm:px-7 sm:py-5">
          <div className="min-w-0">
            <motion.p variants={eyebrowReveal} className="text-[9px] font-semibold uppercase tracking-[0.17em] text-brand-primary">
              Execution path
            </motion.p>
            <motion.h3 variants={headingReveal} className="mt-1 text-[15px] font-semibold tracking-[-0.02em] text-foreground sm:text-[16px]">
              From preflight to a validated project
            </motion.h3>
          </div>

          <motion.span variants={paragraphReveal} className="inline-flex w-fit items-center gap-2 border border-border px-2.5 py-1.5 font-mono text-[8px] uppercase tracking-[0.1em] text-muted-foreground sm:text-[9px]">
            <span
              aria-hidden="true"
              className="size-1 rounded-full bg-brand-primary"
            />
            Temporary staging · 4 stages
          </motion.span>
        </motion.header>

        <motion.ol
          aria-label="Project validation stages"
          variants={shortListStagger}
          className="grid grid-cols-1 gap-px bg-border/70 sm:grid-cols-2 lg:grid-cols-4"
        >
          {pipelineSteps.map((step, index) => (
            <ValidationStep
              key={step.number}
              step={step}
              index={index}
              prefersReduced={reduceMotion}
            />
          ))}
        </motion.ol>

        <div className="grid grid-cols-1 gap-px bg-border/70 lg:grid-cols-2">
          <motion.section
            aria-labelledby="validation-gates-heading"
            initial={reduceMotion ? false : "hidden"}
            whileInView={reduceMotion ? undefined : "visible"}
            viewport={{ once: true, amount: 0.22 }}
            variants={cardReveal}
            className="min-w-0 bg-surface-raised px-5 py-6 sm:px-7 sm:py-7"
          >
            <motion.div variants={sectionStagger} className="mb-5">
              <motion.p variants={eyebrowReveal} className="text-[9px] font-semibold uppercase tracking-[0.17em] text-brand-primary">
                Configuration-dependent checks
              </motion.p>
              <motion.h3
                id="validation-gates-heading"
                variants={headingReveal}
                className="mt-2 text-[18px] font-semibold tracking-[-0.03em] text-foreground"
              >
                Conditional gates
              </motion.h3>
              <motion.p variants={paragraphReveal} className="mt-2 max-w-xl text-[12px] leading-[1.7] text-muted-foreground sm:text-[13px]">
                The production build is universal. Language and code-quality commands follow the options selected for the project.
              </motion.p>
            </motion.div>

            <motion.div variants={listItemReveal} className="border-l-2 border-brand-primary/45 py-1 pl-4">
              <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)] items-start gap-x-3 gap-y-1 sm:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
                <h4 className="min-w-0 text-[12px] font-semibold leading-[1.5] text-foreground sm:text-[13px]">
                  {alwaysCheck.label}
                </h4>
                <span className="min-w-0 text-right font-mono text-[8px] uppercase leading-[1.55] tracking-[0.06em] text-brand-primary sm:text-[9px]">
                  {alwaysCheck.condition}
                </span>
                <p className="col-span-2 mt-0.5 text-[11px] leading-[1.65] text-muted-foreground sm:text-[12px]">
                  {alwaysCheck.detail}
                </p>
              </div>
            </motion.div>

            <motion.div variants={shortListStagger} className="mt-5">
              {conditionalChecks.map((check, index) => (
                <motion.article
                  key={check.label}
                  variants={listItemReveal}
                  custom={reduceMotion ? 0 : index * 0.045}
                  className="grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)] items-start gap-x-3 gap-y-1 border-t border-border/70 py-3.5 first:pt-3 sm:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]"
                >
                  <h4 className="min-w-0 text-[12px] font-semibold leading-[1.5] text-foreground sm:text-[13px]">
                    {check.label}
                  </h4>
                  <span className="min-w-0 text-right text-[9px] leading-[1.55] text-muted-foreground sm:text-[10px]">
                    {check.condition}
                  </span>
                  <p className="col-span-2 text-[11px] leading-[1.65] text-muted-foreground sm:text-[12px]">
                    {check.detail}
                  </p>
                </motion.article>
              ))}
            </motion.div>
          </motion.section>

          <motion.section
            aria-labelledby="validation-recovery-heading"
            initial={reduceMotion ? false : "hidden"}
            whileInView={reduceMotion ? undefined : "visible"}
            viewport={{ once: true, amount: 0.22 }}
            variants={cardReveal}
            custom={0.06}
            className="min-w-0 bg-surface-raised px-5 py-6 sm:px-7 sm:py-7"
          >
            <motion.div variants={sectionStagger} className="mb-5">
              <motion.p variants={eyebrowReveal} className="text-[9px] font-semibold uppercase tracking-[0.17em] text-brand-primary">
                When a run cannot complete
              </motion.p>
              <motion.h3
                id="validation-recovery-heading"
                variants={headingReveal}
                className="mt-2 text-[18px] font-semibold tracking-[-0.03em] text-foreground"
              >
                Failure and recovery
              </motion.h3>
            </motion.div>

            <motion.div variants={shortListStagger}>
              {recoveryPoints.map((point, index) => (
                <motion.article
                  key={point.label}
                  variants={listItemReveal}
                  custom={reduceMotion ? 0 : index * 0.05}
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
            </motion.div>
          </motion.section>
        </div>

        <motion.footer
          initial={reduceMotion ? false : "hidden"}
          whileInView={reduceMotion ? undefined : "visible"}
          viewport={{ once: true, amount: 0.3 }}
          variants={cardReveal}
          className="grid grid-cols-[2.25rem_minmax(0,1fr)] items-start gap-3 border-t border-border-strong bg-surface px-5 py-5 sm:gap-4 sm:px-7 sm:py-6">
          <span
            aria-hidden="true"
            className="flex size-9 shrink-0 items-center justify-center rounded-[4px] border border-brand-primary/35 bg-brand-primary/10 text-brand-primary"
          >
            <CheckCircle2 size={17} strokeWidth={1.7} />
          </span>

          <motion.div variants={sectionStagger} className="min-w-0">
            <motion.p variants={eyebrowReveal} className="text-[9px] font-semibold uppercase tracking-[0.17em] text-brand-primary">
              Safe handoff
            </motion.p>
            <motion.h3 variants={headingReveal} className="mt-1 text-[14px] font-semibold leading-[1.4] text-foreground sm:text-[15px]">
              {promotionStep.label}
            </motion.h3>
            <motion.p variants={paragraphReveal} className="mt-1 text-[11px] leading-[1.7] text-muted-foreground sm:text-[12px]">
              {promotionStep.note}
            </motion.p>
          </motion.div>
        </motion.footer>
      </div>
    </motion.div>
  );
}
