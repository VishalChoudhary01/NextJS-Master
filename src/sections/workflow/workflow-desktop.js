"use client";

import { motion } from "motion/react";
import { workflow } from "./workflow.data";

/* -- Motion ------------------------------------------------ */

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.06, delayChildren: 0.05 } },
};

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

export function WorkflowDesktop({ prefersReduced }) {
  return (
    <motion.div
      variants={stagger}
      initial={prefersReduced ? "visible" : "hidden"}
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
      className="mx-auto hidden max-w-xl sm:block"
    >
      <div className="flex flex-col">
        {workflow.map((step, i) => {
          const Icon = step.icon;
          const isLast = i === workflow.length - 1;
          return (
            <motion.div
              key={step.label}
              custom={i}
              variants={stepIn}
              initial={prefersReduced ? "visible" : "hidden"}
              whileInView="visible"
              viewport={{ once: true, amount: 0.5 }}
              className="flex items-start gap-4"
            >
              {/* Timeline */}
              <div className="flex flex-col items-center">
                <div
                  className={`flex size-8 shrink-0 items-center justify-center rounded-lg ${
                    step.type === "intent"
                      ? "bg-brand-primary/15 text-brand-primary"
                      : step.type === "choice"
                        ? "bg-brand-decision/10 text-brand-decision"
                        : step.type === "action"
                          ? "bg-brand-verified/10 text-brand-verified"
                          : "bg-brand-verified text-white"
                  }`}
                >
                  <Icon size={14} strokeWidth={1.8} />
                </div>
                {!isLast && (
                  <div className="w-px flex-1 bg-border/40" style={{ minHeight: "16px" }} />
                )}
              </div>

              {/* Content */}
              <div className={`flex-1 ${isLast ? "" : "pb-4"}`}>
                <span
                  className={`text-[15px] ${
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
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}
