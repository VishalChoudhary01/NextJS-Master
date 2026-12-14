"use client";

import { motion } from "motion/react";
import { PackageX, Trash2, Wrench, Rocket } from "lucide-react";

const cleanupSteps = [
  {
    number: "01",
    title: "Remove unused packages",
    description: "Keep only the dependencies your project needs.",
    Icon: PackageX,
  },
  {
    number: "02",
    title: "Delete starter files",
    description: "Clear demo pages, examples, and boilerplate.",
    Icon: Trash2,
  },
  {
    number: "03",
    title: "Adjust configuration",
    description: "Align scripts, aliases, and required providers.",
    Icon: Wrench,
  },
  {
    number: "04",
    title: "Start building",
    description: "Move on once the foundation fits the project.",
    Icon: Rocket,
    outcome: true,
  },
];

const listVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08, delayChildren: 0.04 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 9 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
  },
};

export function StepFlow({ prefersReduced }) {
  return (
    <motion.ol
      aria-label="A typical manual setup sequence"
      variants={listVariants}
      initial={prefersReduced ? "visible" : "hidden"}
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      className="relative grid grid-cols-1 gap-y-6 lg:grid-cols-4 lg:gap-0"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-5 left-5 top-5 w-px bg-border/70 lg:hidden"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-[12.5%] right-[12.5%] top-5 hidden h-px bg-border/70 lg:block"
      />

      {cleanupSteps.map(({ number, title, description, Icon, outcome }) => (
        <motion.li
          key={number}
          variants={itemVariants}
          className="relative flex items-start gap-4 lg:flex-col lg:items-center lg:gap-3 lg:px-4 lg:text-center"
        >
          <span
            className={
              "relative z-10 flex size-10 shrink-0 items-center justify-center rounded-[4px] border bg-background " +
              (outcome
                ? "border-brand-primary/45 text-brand-primary"
                : "border-border text-muted")
            }
            aria-hidden="true"
          >
            <Icon size={17} strokeWidth={1.8} />
          </span>

          <div className="min-w-0 pt-0.5 lg:pt-0">
            <div className="mb-1.5 flex flex-wrap items-baseline gap-x-2 gap-y-1 lg:justify-center">
              <span
                className={
                  "font-mono text-[10px] tabular-nums " +
                  (outcome ? "text-brand-primary" : "text-muted/65")
                }
              >
                {number}
              </span>
              <h3 className="text-[13px] font-semibold leading-snug tracking-[-0.01em] text-foreground sm:text-sm">
                {title}
              </h3>
            </div>
            <p className="max-w-[15rem] text-[11px] leading-relaxed text-muted sm:text-xs lg:mx-auto">
              {description}
            </p>
          </div>
        </motion.li>
      ))}
    </motion.ol>
  );
}
