import { motion } from "motion/react";
import { CheckCircle2 } from "lucide-react";

/* ── Component ───────────────────────────────────────────── */

export function ValidationStep({ step, index, isLast, prefersReduced }) {
  const Icon = step.icon;

  return (
    <motion.div
      custom={index}
      variants={{
        hidden: { opacity: 0, y: 10 },
        visible: (idx) => ({
          opacity: 1,
          y: 0,
          transition: {
            duration: 0.4,
            ease: [0.22, 1, 0.36, 1],
            delay: 0.15 + idx * 0.07,
          },
        }),
      }}
      initial={prefersReduced ? "visible" : "hidden"}
      whileInView="visible"
      viewport={{ once: true, amount: 0.5 }}
      className="flex"
    >
      {/* Timeline column — hidden on mobile */}
      <div className="hidden sm:flex sm:flex-col sm:items-center">
        {/* Icon node: pending=neutral, last=teal verified */}
        <div
          className={`flex size-9 shrink-0 items-center justify-center rounded-lg transition-colors duration-300 ${
            isLast
              ? "bg-brand-verified text-white"
              : "bg-surface-raised text-muted dark:bg-surface-raised/80 dark:text-muted/70"
          }`}
        >
          <Icon size={16} strokeWidth={1.8} />
        </div>
        {/* Connector */}
        {!isLast && (
          <div className="w-px flex-1 bg-border/50 dark:bg-border/40" style={{ minHeight: "20px" }} />
        )}
      </div>

      {/* Content */}
      <div className={`flex-1 sm:ml-5 ${isLast ? "" : "pb-4"}`}>
        <div className="flex items-center gap-3">
          {/* Mobile icon */}
          <div
            className={`flex sm:hidden size-8 shrink-0 items-center justify-center rounded-lg ${
              isLast
                ? "bg-brand-verified text-white"
                : "bg-surface-raised text-muted dark:bg-surface-raised/80 dark:text-muted/70"
            }`}
          >
            <Icon size={14} strokeWidth={1.8} />
          </div>
          <div>
            <p className={`text-[14px] sm:text-[15px] ${
              isLast
                ? "font-semibold text-brand-verified"
                : "font-medium text-foreground/80 dark:text-foreground/70"
            }`}>
              {step.label}
            </p>
            <p className="text-[12px] text-muted/60 sm:text-[13px]">
              {step.note}
            </p>
          </div>
          {isLast && (
            <CheckCircle2
              size={16}
              className="ml-auto text-brand-verified"
              aria-hidden="true"
            />
          )}
        </div>
      </div>
    </motion.div>
  );
}
