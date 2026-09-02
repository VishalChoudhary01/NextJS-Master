"use client";

import { motion } from "motion/react";
import { mobileGroups } from "./workflow.data";

/* -- Motion ------------------------------------------------ */

const stepIn = {
  hidden: { opacity: 0, y: 8 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.4,
      ease: [0.22, 1, 0.36, 1],
      delay: 0.15 + i * 0.06,
    },
  }),
};

/* -- Component --------------------------------------------- */

export function WorkflowMobile({ prefersReduced }) {
  return (
    <div className="mx-auto max-w-xl sm:hidden">
      <div className="flex flex-col gap-6">
        {mobileGroups.map((group, gi) => (
          <motion.div
            key={group.label}
            custom={gi}
            variants={stepIn}
            initial={prefersReduced ? "visible" : "hidden"}
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            {/* Group label */}
            <span className="mb-2 block text-[10px] font-bold uppercase tracking-[0.2em] text-muted/50">
              {group.label}
            </span>
            {/* Group steps */}
            <div className="flex flex-col pl-3">
              {group.steps.map((step, si) => {
                const Icon = step.icon;
                const isLastInGroup = si === group.steps.length - 1;
                return (
                  <div key={step.label} className="flex items-center gap-3">
                    <div className="flex flex-col items-center">
                      <div
                        className={`flex size-7 shrink-0 items-center justify-center rounded-lg ${
                          step.type === "intent"
                            ? "bg-brand-primary/15 text-brand-primary"
                            : step.type === "choice"
                              ? "bg-brand-decision/10 text-brand-decision"
                              : step.type === "action"
                                ? "bg-brand-verified/10 text-brand-verified"
                                : "bg-brand-verified text-white"
                        }`}
                      >
                        <Icon size={12} strokeWidth={1.8} />
                      </div>
                      {!isLastInGroup && (
                        <div className="w-px h-3 bg-border/40" />
                      )}
                    </div>
                    <span
                      className={`text-[14px] ${
                        step.type === "intent"
                          ? "font-semibold text-foreground italic"
                          : step.type === "result"
                            ? "font-semibold text-foreground"
                            : "font-medium text-muted"
                      }`}
                    >
                      {step.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
