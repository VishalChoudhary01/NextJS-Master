import { motion } from "motion/react";
import { useIconHover } from "@animateicons/react";

export function ValidationStep({ step, index, prefersReduced }) {
  const Icon = step.icon;
  const { ref: iconRef, triggerProps } = useIconHover();

  return (
    <motion.article
      initial={prefersReduced ? false : { opacity: 0, y: 5 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.34,
        delay: prefersReduced ? 0 : index * 0.05,
        ease: [0.22, 1, 0.36, 1],
      }}
      {...triggerProps}
      className="group min-w-0 bg-surface-raised p-5 sm:p-6 lg:p-7"
    >
      <div className="mb-6 flex items-center justify-between gap-3">
        <span className="font-mono text-[10px] font-medium tracking-[0.08em] text-brand-primary">
          {step.number}
        </span>
        <span className="flex size-8 items-center justify-center rounded-[4px] border border-border bg-background text-muted-foreground transition-colors duration-200 group-hover:border-brand-primary/50 group-hover:text-brand-primary">
          <Icon
            ref={iconRef}
            size={17}
            color="currentColor"
            duration={0.7}
            isAnimated={!prefersReduced}
            aria-hidden="true"
          />
        </span>
      </div>

      <h4 className="max-w-[15rem] text-[15px] font-semibold leading-[1.35] tracking-[-0.02em] text-foreground sm:text-[16px]">
        {step.label}
      </h4>
      <p className="mt-2.5 max-w-[25rem] text-[12px] leading-[1.75] text-muted-foreground sm:text-[13px]">
        {step.note}
      </p>
    </motion.article>
  );
}
