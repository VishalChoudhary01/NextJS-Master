"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "motion/react";
import { Check } from "lucide-react";
import { workflow } from "./workflow.data";

const stageVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.48, ease: [0.22, 1, 0.36, 1] },
  },
};

function WorkflowPhaseIcon({ Icon, title, active, prefersReduced }) {
  const iconRef = useRef(null);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const shouldAnimate = !prefersReduced && (active || hovered || focused);

  useEffect(() => {
    const icon = iconRef.current;

    if (!icon) return undefined;

    if (shouldAnimate) {
      icon.startAnimation?.();
    } else {
      icon.stopAnimation?.();
    }
  }, [shouldAnimate]);

  return (
    <span
      role="img"
      aria-label={title + " phase icon"}
      tabIndex={0}
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      className="inline-flex items-center justify-center rounded-[2px] outline-none focus-visible:outline-2 focus-visible:outline-brand-primary focus-visible:outline-offset-4"
    >
      <Icon ref={iconRef} size={18} color="currentColor" />
    </span>
  );
}

function ProgressMarker({ stage, active, complete }) {
  return (
    <span
      aria-hidden="true"
      className={
        "relative z-10 grid size-11 shrink-0 place-items-center overflow-visible rounded-[4px] border bg-surface-raised text-muted shadow-[0_1px_0_rgba(20,19,15,0.025)] " +
        (active
          ? "border-brand-primary/50 text-brand-primary ring-[3px] ring-brand-primary/[0.07]"
          : complete
            ? "border-brand-primary/45 bg-brand-primary/[0.08] text-brand-primary"
            : "border-border")
      }
    >
      <motion.svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 size-full overflow-visible text-brand-primary"
        viewBox="0 0 44 44"
        fill="none"
      >
        <motion.rect
          x="0.75"
          y="0.75"
          width="42.5"
          height="42.5"
          rx="3.5"
          stroke="currentColor"
          strokeWidth="1.35"
          strokeLinecap="round"
          pathLength={1}
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{
            pathLength: active || complete ? 1 : 0,
            opacity: active || complete ? 1 : 0,
          }}
          transition={{
            pathLength: active
              ? { duration: 1.24, ease: "linear" }
              : { duration: 0.16, ease: "easeOut" },
            opacity: { duration: 0.12 },
          }}
        />
      </motion.svg>
      <span className="relative z-10 grid place-items-center">
        <AnimatePresence mode="wait" initial={false}>
          {complete ? (
            <motion.span
              key="complete"
              initial={{ opacity: 0, scale: 0.72, rotate: -12 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, scale: 0.72, rotate: 12 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            >
              <Check size={16} strokeWidth={2.2} />
            </motion.span>
          ) : (
            <motion.span
              key="number"
              initial={{ opacity: 0, scale: 0.78 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.78 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="font-mono text-[12px] font-medium tabular-nums"
            >
              {stage.number}
            </motion.span>
          )}
        </AnimatePresence>
      </span>
    </span>
  );
}

export function WorkflowProgress({ prefersReduced }) {
  const railRef = useRef(null);
  const isInView = useInView(railRef, { once: true, amount: 0.22 });
  const [activeIndex, setActiveIndex] = useState(-1);

  // This is a labelled explanatory sequence, not a live generation status.
  useEffect(() => {
    if (prefersReduced) {
      const timer = setTimeout(() => setActiveIndex(-1), 0);
      return () => clearTimeout(timer);
    }

    if (isInView && activeIndex === -1) {
      const timer = setTimeout(() => setActiveIndex(0), 0);
      return () => clearTimeout(timer);
    }

    return undefined;
  }, [activeIndex, isInView, prefersReduced]);

  useEffect(() => {
    if (
      prefersReduced ||
      !isInView ||
      activeIndex < 0 ||
      activeIndex >= workflow.length
    ) {
      return undefined;
    }

    const timer = setTimeout(() => {
      setActiveIndex((current) => current + 1);
    }, 1380);

    return () => clearTimeout(timer);
  }, [activeIndex, isInView, prefersReduced]);

  const progress =
    activeIndex <= 0
      ? 0
      : Math.min(activeIndex / (workflow.length - 1), 1);

  return (
    <div ref={railRef} className="mt-10 isolate sm:mt-12 lg:mt-14">
      <div className="mb-6 flex flex-wrap items-center gap-x-3 gap-y-1">
        <span className="font-mono text-[9px] font-medium uppercase tracking-[0.16em] text-brand-primary">
          The three steps
        </span>
        <span className="h-px w-5 bg-border-strong" aria-hidden="true" />
        <span className="text-[10px] text-muted">
          A quick overview; watch the real CLI run above to see each prompt.
        </span>
      </div>

      <div className="relative">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-[22px] left-[21px] top-[22px] z-0 block w-px overflow-hidden bg-border md:hidden"
        >
          <motion.span
            className="block size-full origin-top bg-brand-primary md:origin-left"
            style={{ scaleY: progress }}
          />
        </span>
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-[16.6667%] right-[16.6667%] top-[21px] z-0 hidden h-px overflow-hidden bg-border md:block"
        >
          <motion.span
            className="block size-full origin-top bg-brand-primary md:origin-left"
            style={{ scaleX: progress }}
          />
        </span>

        <motion.ol
          aria-label="Three steps in the NextJS Master workflow"
          initial={prefersReduced ? "visible" : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.18 }}
          className="relative grid grid-cols-1 gap-y-7 md:grid-cols-3 md:gap-x-7 md:gap-y-0 xl:gap-x-12"
        >
          {workflow.map((stage, index) => {
            const Icon = stage.icon;
            const complete = !prefersReduced && activeIndex > index;
            const active = !prefersReduced && activeIndex === index;

            return (
              <motion.li
                key={stage.id}
                variants={stageVariants}
                className="relative z-10 flex min-w-0 items-start gap-4 md:flex-col md:items-center md:gap-5 md:text-center"
              >
                <ProgressMarker stage={stage} active={active} complete={complete} />

                <div className="min-w-0 pt-0.5 md:max-w-[340px] md:pt-0">
                  <div className="mb-2 flex items-center gap-2 md:justify-center">
                    <span
                      className={
                        "inline-flex shrink-0 items-center justify-center text-muted transition-colors duration-300 " +
                        (active ? "text-brand-primary" : "")
                      }
                    >
                      <WorkflowPhaseIcon
                        Icon={Icon}
                        title={stage.label}
                        active={active}
                        prefersReduced={prefersReduced}
                      />
                    </span>
                    <span className="font-mono text-[9px] font-medium uppercase tracking-[0.16em] text-muted/65">
                      {stage.category}
                    </span>
                  </div>

                  <h3 className="text-[14px] font-semibold tracking-[-0.025em] text-foreground sm:text-[15px]">
                    {stage.label}
                  </h3>
                  <p className="mt-2 max-w-[520px] text-[11px] leading-[1.75] text-muted sm:text-xs md:mx-auto">
                    {stage.detail}
                  </p>
                </div>
              </motion.li>
            );
          })}
        </motion.ol>
      </div>
    </div>
  );
}
