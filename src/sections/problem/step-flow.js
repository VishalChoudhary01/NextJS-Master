"use client";

import { useState, useEffect, useRef, useMemo } from "react";
import { motion } from "motion/react";
import { derivePipelineState } from "./pipeline-data";
import { PipelineNode } from "./pipeline-node";

/* ── Auto-cycling timing (ms) ───────────────────────── */
const STEP_DURATION = 1800;
const DONE_HOLD = 1200;
const RESET_HOLD = 800;

/* ── Progress helpers ────────────────────────────────────── */

const TOTAL = 7;

function stepToProgress(activeStep) {
  if (activeStep < 0) return 0;
  if (activeStep >= TOTAL) return 1;
  return activeStep / (TOTAL - 1);
}

/* ── Component ───────────────────────────────────────────── */

export function StepFlow({ prefersReduced, activeStep: activeStepProp, autoPlay = true }) {
  const [cycleStep, setCycleStep] = useState(-1);
  const timerRef = useRef(null);

  useEffect(() => {
    if (!autoPlay || prefersReduced) return;

    const tick = () => {
      setCycleStep((prev) => {
        if (prev < 0) return 0;
        if (prev < TOTAL - 1) return prev + 1;
        if (prev === TOTAL - 1) return TOTAL;
        return -1;
      });
    };

    const schedule = (step) => {
      clearTimeout(timerRef.current);
      const delay = step < 0 ? RESET_HOLD : step >= TOTAL ? DONE_HOLD : STEP_DURATION;
      timerRef.current = setTimeout(tick, delay);
    };

    schedule(cycleStep);
    return () => clearTimeout(timerRef.current);
  }, [cycleStep, autoPlay, prefersReduced]);

  const activeStep = autoPlay && !prefersReduced ? cycleStep : (activeStepProp ?? 2);
  const pipeline = derivePipelineState(activeStep);
  const progress = useMemo(() => stepToProgress(activeStep), [activeStep]);

  return (
    <motion.div
      initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* ═══════════════════════════════════════════════
          DESKTOP (lg+) — single horizontal track
          Line passes through CENTER of node boxes (20px)
          ═══════════════════════════════════════════════ */}
      <div className="hidden lg:block">
        <div className="relative mx-auto max-w-4xl px-8">
          {/* Track line — background (behind nodes) */}
          <div className="absolute top-5 left-8 right-8 z-0 h-px bg-border/40" />

          {/* Track line — progress fill (behind nodes) */}
          <motion.div
            className="absolute top-5 left-8 z-0 h-px bg-brand-primary/70"
            animate={{ width: `${progress * 100}%` }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            style={{ maxWidth: "calc(100% - 4rem)" }}
          />

          {/* Stream particle — synced to active track */}
          {!prefersReduced && (
            <motion.div
              className="absolute top-5 left-8 z-0 h-px overflow-hidden"
              animate={{ width: `${progress * 100}%` }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              style={{ maxWidth: "calc(100% - 4rem)" }}
            >
              <div className="streamline-particle" />
            </motion.div>
          )}

          {/* Nodes (above track line) */}
          <div className="relative z-10 flex justify-between">
            {pipeline.map((step) => (
              <PipelineNode key={step.id} step={step} />
            ))}
          </div>
        </div>
      </div>

      {/* ═══════════════════════════════════════════════
          TABLET (sm–lg) — two rows with continuation
          ═══════════════════════════════════════════════ */}
      <div className="hidden sm:block lg:hidden">
        <div className="relative mx-auto max-w-lg">
          {/* Row 1: steps 0–3 */}
          <div className="relative">
            {/* Background line (behind) */}
            <div className="absolute top-4 left-4 right-4 z-0 h-px bg-border/40" />
            {/* Progress line (behind) */}
            <motion.div
              className="absolute top-4 left-4 z-0 h-px bg-brand-primary/70"
              animate={{ width: `${Math.min(progress * 100, 33.3) * 3}%` }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            />
            {/* Stream particle — synced to row progress */}
            {!prefersReduced && (
              <motion.div
                className="absolute top-4 left-4 z-0 h-px overflow-hidden"
                animate={{ width: `${Math.min(progress * 100, 33.3) * 3}%` }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="streamline-particle" />
              </motion.div>
            )}
            {/* Nodes (above track) */}
            <div className="relative z-10 flex justify-between">
              {pipeline.slice(0, 4).map((step) => (
                <PipelineNode key={step.id} step={step} size="sm" />
              ))}
            </div>
          </div>

          {/* Continuation connector */}
          <div className="flex justify-end pr-1">
            <div className="relative h-6 w-px">
              <div className="absolute inset-0 z-0 bg-border/40" />
              <motion.div
                className="absolute top-0 left-0 z-0 w-px bg-brand-primary/70"
                animate={{
                  height: progress > 0.333 ? `${Math.min((progress - 0.333) / 0.167, 1) * 100}%` : "0%",
                }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              />
              <svg width="8" height="6" viewBox="0 0 8 6" fill="none" className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 text-border/60">
                <path d="M1 1L4 5L7 1" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
          </div>

          {/* Row 2: steps 4–6 */}
          <div className="relative">
            <div className="absolute top-4 left-4 right-4 z-0 h-px bg-border/40" />
            <motion.div
              className="absolute top-4 left-4 z-0 h-px bg-brand-primary/70"
              animate={{ width: progress > 0.5 ? `${(progress - 0.5) * 100 * 3}%` : "0%" }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            />
            {/* Stream particle — synced to row progress */}
            {!prefersReduced && progress > 0.5 && (
              <motion.div
                className="absolute top-4 left-4 z-0 h-px overflow-hidden"
                animate={{ width: `${(progress - 0.5) * 100 * 3}%` }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="streamline-particle" />
              </motion.div>
            )}
            <div className="relative z-10 flex justify-between">
              {pipeline.slice(4).map((step) => (
                <PipelineNode key={step.id} step={step} size="sm" />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ═══════════════════════════════════════════════
          MOBILE (<sm) — vertical track
          Line passes through CENTER of 24px number box
          ═══════════════════════════════════════════════ */}
      <div className="sm:hidden">
        <div className="relative mx-auto max-w-xs">
          {/* Vertical background line — behind nodes, at center of 24px box (left-3 = 12px) */}
          <div className="absolute top-0 bottom-0 left-3 z-0 w-px bg-border/40" />

          {/* Vertical progress line */}
          <motion.div
            className="absolute top-0 left-3 z-0 w-px bg-brand-primary/70 origin-top"
            animate={{ height: `${progress * 100}%` }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          />

          {/* Stream particle — synced to vertical progress */}
          {!prefersReduced && (
            <motion.div
              className="absolute left-3 z-0 w-px overflow-hidden origin-top"
              animate={{ height: `${progress * 100}%` }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="streamline-particle-v" />
            </motion.div>
          )}

          {/* Nodes */}
          <div className="relative z-10 flex flex-col">
            {pipeline.map((step) => (
              <MobileNode key={step.id} step={step} />
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

/* ── Mobile timeline node ────────────────────────────────── */

function MobileNode({ step }) {
  const { index, label, note, status } = step;

  return (
    <div className="flex items-center py-3">
      {/* Numbered box — centered on the track line */}
      <div
        className={`relative z-10 flex size-6 shrink-0 items-center justify-center rounded border transition-all duration-400 ${
          status === "completed"
            ? "border-border-strong bg-surface-raised"
            : status === "active"
              ? "border-brand-primary/60 bg-brand-primary/10"
              : "border-border bg-surface-raised"
        }`}
      >
        {status === "completed" ? (
          <svg width="10" height="10" viewBox="0 0 10 10" fill="none" className="text-foreground">
            <path d="M2 5L4.5 7.5L8 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        ) : (
          <span className={`text-[9px] font-bold tabular-nums transition-colors duration-300 ${status === "active" ? "text-foreground" : "text-muted/50"}`}>
            {String(index + 1).padStart(2, "0")}
          </span>
        )}
      </div>

      {/* Label + note — vertically centered with the box */}
      <div className="ml-4 min-h-[24px] flex flex-col justify-center">
        <p className={`text-[13px] font-semibold leading-tight transition-colors duration-300 ${
          status === "completed" ? "text-foreground"
            : status === "active" ? "text-foreground font-bold"
              : "text-muted/50"
        }`}>
          {label}
        </p>
        <p className={`mt-0.5 text-[11px] leading-tight transition-colors duration-300 ${
          status === "completed" ? "text-muted/60"
            : status === "active" ? "text-muted/80"
              : "text-muted/40"
        }`}>
          {note}
        </p>
      </div>
    </div>
  );
}
