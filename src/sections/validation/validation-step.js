import { motion } from "motion/react";

export function ValidationStep({ step, index, prefersReduced }) {
  const Icon = step.icon;

  return (
    <motion.article
      custom={index}
      initial={prefersReduced ? "visible" : "hidden"}
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={{
        hidden: { opacity: 0, y: 8 },
        visible: (position) => ({
          opacity: 1,
          y: 0,
          transition: {
            duration: 0.42,
            delay: prefersReduced ? 0 : position * 0.055,
            ease: [0.22, 1, 0.36, 1],
          },
        }),
      }}
      className="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-3 border-b border-border/70 py-5 first:pt-4 last:border-b-0 sm:grid-cols-[2.75rem_minmax(0,1fr)] sm:gap-4"
    >
      <span className="mt-0.5 flex size-9 items-center justify-center rounded-[4px] border border-border bg-background text-muted-foreground sm:size-10">
        <Icon size={17} strokeWidth={1.7} aria-hidden="true" />
      </span>

      <div className="min-w-0">
        <h3 className="text-[14px] font-semibold leading-5 text-foreground sm:text-[15px]">
          {step.label}
        </h3>
        <p className="mt-1.5 max-w-2xl text-[12px] leading-[1.7] text-muted-foreground sm:text-[13px]">
          {step.note}
        </p>
      </div>
    </motion.article>
  );
}
