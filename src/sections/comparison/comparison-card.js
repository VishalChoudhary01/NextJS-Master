"use client";

import { useRef } from "react";
import { motion, useInView } from "motion/react";
import { ComparisonStepList } from "./comparison-step-list";

const easeOut = [0.22, 1, 0.36, 1];

const sceneReveal = {
  hidden: (direction) => ({
    clipPath: direction === "left"
      ? "inset(0 100% 0 0)"
      : "inset(0 0 0 100%)",
    scale: 1.035,
  }),
  visible: {
    clipPath: "inset(0 0 0 0)",
    scale: 1,
    transition: {
      clipPath: { duration: 0.74, ease: easeOut },
      scale: { duration: 0.9, ease: easeOut },
    },
  },
};

const panelReveal = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.48,
      delay: 0.12,
      ease: easeOut,
    },
  },
};

const rowVariants = {
  hidden: { opacity: 0, x: -7 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.34, ease: easeOut },
  },
};

export function ComparisonCard({
  eyebrow,
  title,
  description,
  steps,
  visualKind,
  revealFrom,
  accent = false,
  prefersReduced = false,
  className = "",
}) {
  const borderRef = useRef(null);
  const borderIsInView = useInView(borderRef, { amount: 0.2 });
  const reduceMotion = Boolean(prefersReduced);

  return (
    <div className={"h-full min-w-0 " + className}>
      <motion.article
        ref={borderRef}
        initial={reduceMotion ? "visible" : "hidden"}
        whileInView="visible"
        viewport={{ once: true, amount: 0.18 }}
        className="relative isolate h-full min-w-0 overflow-hidden rounded-[5px] bg-border-strong/85 p-px shadow-[0_24px_58px_-42px_rgba(20,19,15,0.48)]"
      >
        {accent && !reduceMotion ? (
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
                : { duration: 0.2, ease: easeOut }
            }
            className="pointer-events-none absolute left-1/2 top-0 z-0 size-[220px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle_at_center,rgba(235,196,93,0.98)_0%,rgba(195,154,67,0.55)_27%,rgba(195,154,67,0.14)_54%,transparent_72%)] opacity-90"
          />
        ) : null}

        <div className="relative isolate flex h-full min-w-0 flex-col overflow-hidden rounded-[4px] bg-surface p-2">
          <motion.div
            aria-hidden="true"
            custom={revealFrom}
            variants={sceneReveal}
            className="absolute inset-2 overflow-hidden rounded-[2px] bg-[#24231f]"
          >
            {visualKind === "manual" ? (
              <>
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_76%_22%,rgba(211,174,94,0.2),transparent_38%),linear-gradient(125deg,transparent_0_18%,rgba(239,230,205,0.06)_18.1%_18.3%,transparent_18.4%),repeating-linear-gradient(0deg,transparent_0_25px,rgba(241,238,228,0.12)_25px_26px),repeating-linear-gradient(90deg,transparent_0_39px,rgba(241,238,228,0.08)_39px_40px)]" />
                <div className="absolute left-[12%] top-[18%] h-[62%] w-[58%] rotate-[-4deg] border border-[rgba(239,230,205,0.45)] bg-[linear-gradient(90deg,rgba(239,230,205,0.38)_0_28%,transparent_28.2%),repeating-linear-gradient(0deg,transparent_0_12px,rgba(239,230,205,0.17)_12px_13px),rgba(20,19,15,0.42)] shadow-[16px_12px_0_-1px_rgba(20,19,15,0.42),16px_12px_0_0_rgba(239,230,205,0.24)]" />
                <div className="absolute right-[10%] top-[30%] h-[42%] w-[22%] rotate-[5deg] border border-[rgba(211,174,94,0.5)] bg-[linear-gradient(90deg,rgba(211,174,94,0.58)_0_34%,transparent_34.2%),repeating-linear-gradient(0deg,transparent_0_10px,rgba(239,230,205,0.2)_10px_11px),rgba(20,19,15,0.72)]" />
              </>
            ) : (
              <>
                <div className="absolute inset-0 bg-[#24231f] bg-[url('https://images.unsplash.com/photo-1771057761600-0bfaa2646bd0?auto=format&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&ixlib=rb-4.1.0&q=60&w=3000')] bg-cover bg-[position:center_44%]" />
                <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(20,19,15,0.08),transparent_62%,rgba(20,19,15,0.12))] dark:bg-[linear-gradient(90deg,rgba(20,19,15,0.24),rgba(20,19,15,0.06)_48%,rgba(20,19,15,0.36))]" />
              </>
            )}
          </motion.div>

          <motion.div
            variants={panelReveal}
            className={
              "relative z-10 flex min-w-0 flex-1 flex-col rounded-[3px] border border-border-strong/65 border-t-brand-primary/55 bg-surface-raised/80 p-4 shadow-[0_22px_46px_-36px_rgba(20,19,15,0.38),inset_0_1px_0_rgba(255,255,255,0.42)] backdrop-blur-2xl backdrop-saturate-150 dark:bg-surface-raised/80 dark:shadow-[0_24px_50px_-38px_rgba(0,0,0,0.92),inset_0_1px_0_rgba(255,255,255,0.07)] sm:p-[clamp(17px,2vw,25px)]" +
              (accent
                ? " border-t-brand-primary/80 bg-surface-raised/75 dark:bg-surface-raised/75"
                : "")
            }
          >
            <div className="mb-[17px]">
              <p
                className={
                  "mb-2 font-mono text-[9px] font-semibold leading-[1.4] tracking-[0.16em] uppercase " +
                  (accent ? "text-brand-primary" : "text-muted")
                }
              >
                {eyebrow}
              </p>
              <h3 className="text-[clamp(17px,1.45vw,20px)] font-semibold leading-[1.15] tracking-[-0.03em] text-foreground">
                {title}
              </h3>
              <p className="mt-[9px] max-w-[440px] text-[12px] leading-[1.7] text-muted">
                {description}
              </p>
            </div>

            <ComparisonStepList
              steps={steps}
              accent={accent}
              rowVariants={rowVariants}
              prefersReduced={reduceMotion}
            />
          </motion.div>
        </div>
      </motion.article>
    </div>
  );
}
