"use client";

import { motion } from "motion/react";
import { workflow } from "./workflow.data";

const itemVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.46, ease: [0.22, 1, 0.36, 1] },
  },
};

export function WorkflowDesktop({ prefersReduced }) {
  return (
    <motion.div
      initial={prefersReduced ? "visible" : "hidden"}
      whileInView="visible"
      viewport={{ once: true, amount: 0.18 }}
      className="hidden lg:grid lg:grid-cols-3"
    >
      {workflow.map((stage, index) => {
        const Icon = stage.icon;

        return (
          <motion.article
            key={stage.id}
            variants={itemVariants}
            className={
              "min-w-0 border-t border-border pt-5 lg:pt-6 " +
              (index > 0 ? "lg:border-l lg:pl-8 xl:pl-12 " : "lg:pr-8 xl:pr-12 ") +
              (index === 1 ? "lg:pr-8 xl:pr-12 " : index === 2 ? "lg:pr-0 " : "")
            }
          >
            <div className="mb-6 flex items-center justify-between gap-4">
              <span className="font-mono text-[9px] font-medium uppercase tracking-[0.16em] text-muted/65">
                {stage.number} / {stage.category}
              </span>
              <span
                className={
                  "flex size-9 items-center justify-center rounded-[4px] border " +
                  (index === 2
                    ? "border-brand-primary/40 bg-brand-primary/[0.07] text-brand-primary"
                    : "border-border bg-surface-raised text-muted")
                }
                aria-hidden="true"
              >
                <Icon size={17} strokeWidth={1.8} />
              </span>
            </div>

            <h3 className="text-[16px] font-semibold tracking-[-0.025em] text-foreground xl:text-[18px]">
              {stage.label}
            </h3>
            <p className="mt-3 max-w-[390px] text-[12px] leading-[1.8] text-muted sm:text-[13px]">
              {stage.detail}
            </p>
          </motion.article>
        );
      })}
    </motion.div>
  );
}
