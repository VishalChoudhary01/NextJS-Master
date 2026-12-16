"use client";

import { motion } from "motion/react";
import { workflow } from "./workflow.data";

const itemVariants = {
  hidden: { opacity: 0, y: 9 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.42, ease: [0.22, 1, 0.36, 1] },
  },
};

export function WorkflowMobile({ prefersReduced }) {
  return (
    <motion.div
      initial={prefersReduced ? "visible" : "hidden"}
      whileInView="visible"
      viewport={{ once: true, amount: 0.12 }}
      className="flex flex-col lg:hidden"
    >
      {workflow.map((stage, index) => {
        const Icon = stage.icon;

        return (
          <motion.article
            key={stage.id}
            variants={itemVariants}
            className={
              "flex gap-4 border-t border-border py-5 first:pt-0 last:pb-0 " +
              (index === 2 ? "border-brand-primary/45" : "")
            }
          >
            <span
              className={
                "mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-[4px] border " +
                (index === 2
                  ? "border-brand-primary/40 bg-brand-primary/[0.07] text-brand-primary"
                  : "border-border bg-surface-raised text-muted")
              }
              aria-hidden="true"
            >
              <Icon size={17} strokeWidth={1.8} />
            </span>

            <div className="min-w-0">
              <p className="mb-1.5 font-mono text-[9px] font-medium uppercase tracking-[0.16em] text-muted/65">
                {stage.number} / {stage.category}
              </p>
              <h3 className="text-[14px] font-semibold tracking-[-0.02em] text-foreground">
                {stage.label}
              </h3>
              <p className="mt-2 max-w-[520px] text-[11px] leading-[1.75] text-muted sm:text-xs">
                {stage.detail}
              </p>
            </div>
          </motion.article>
        );
      })}
    </motion.div>
  );
}
