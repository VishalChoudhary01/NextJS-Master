import { motion } from "motion/react";
import { useIconHover } from "@animateicons/react";

export function ValidationStep({ step, index, prefersReduced }) {
  const Icon = step.icon;
  const { ref: iconRef, triggerProps } = useIconHover();

  return (
    <motion.li
      initial={prefersReduced ? false : { opacity: 0, y: 5 }}
      whileInView={prefersReduced ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.34,
        delay: prefersReduced ? 0 : index * 0.05,
        ease: [0.22, 1, 0.36, 1],
      }}
      {...triggerProps}
      className="group/step grid min-w-0 grid-cols-[2rem_minmax(0,1fr)] gap-x-3 gap-y-1 bg-surface-raised px-5 py-4 sm:block sm:p-5 lg:p-6 xl:p-7"
    >
      <div className="relative row-span-2 flex justify-center sm:mb-5 sm:justify-start">
        <span className="relative z-10 flex size-8 shrink-0 items-center justify-center rounded-[4px] border border-brand-primary/35 bg-background font-mono text-[10px] font-medium tracking-[0.08em] text-brand-primary">
          {step.number}
        </span>
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-8 bottom-[-3rem] z-0 w-px -translate-x-1/2 bg-border sm:hidden group-last/step:hidden"
        />
      </div>

      <div className="flex min-w-0 items-start justify-between gap-3">
        <h4 className="min-w-0 pt-0.5 text-[14px] font-semibold leading-[1.35] tracking-[-0.02em] text-foreground sm:text-[15px] lg:text-[15px]">
          {step.label}
        </h4>
        <span className="flex size-8 shrink-0 items-center justify-center rounded-[4px] border border-border bg-background text-muted-foreground transition-colors duration-200 group-hover/step:border-brand-primary/50 group-hover/step:text-brand-primary">
          <Icon
            ref={iconRef}
            size={16}
            duration={0.7}
            isAnimated={!prefersReduced}
            aria-hidden="true"
          />
        </span>
      </div>

      <p className="col-start-2 min-w-0 text-[11px] leading-[1.7] text-muted-foreground sm:mt-2.5 sm:text-[12px] lg:text-[12px]">
        {step.note}
      </p>
    </motion.li>
  );
}
