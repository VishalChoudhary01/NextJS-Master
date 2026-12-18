"use client";

import { useEffect, useRef, useState } from "react";
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useMotionValueEvent,
  useTransform,
} from "motion/react";
import {
  PackageXIcon,
  Trash2Icon,
  WrenchIcon,
  RocketIcon,
} from "@animateicons/react/lucide";

const cleanupSteps = [
  {
    number: "01",
    title: "Remove unused packages",
    description: "Keep only the dependencies your project needs.",
    Icon: PackageXIcon,
  },
  {
    number: "02",
    title: "Delete starter files",
    description: "Clear demo pages, examples, and boilerplate.",
    Icon: Trash2Icon,
  },
  {
    number: "03",
    title: "Adjust configuration",
    description: "Align scripts, aliases, and required providers.",
    Icon: WrenchIcon,
  },
  {
    number: "04",
    title: "Start building",
    description: "Move on once the foundation fits the project.",
    Icon: RocketIcon,
    outcome: true,
  },
];

const listVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.09, delayChildren: 0.04 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.48, ease: [0.22, 1, 0.36, 1] },
  },
};

function CleanupStepIcon({ Icon, title, active, prefersReduced }) {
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
      aria-label={title + " step icon"}
      tabIndex={0}
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      className="relative z-10 inline-flex items-center justify-center rounded-[2px] outline-none focus-visible:outline-2 focus-visible:outline-brand-primary focus-visible:outline-offset-4"
    >
      <Icon ref={iconRef} size={19} color="currentColor" />
    </span>
  );
}

export function StepFlow({ prefersReduced }) {
  const flowRef = useRef(null);
  const isInView = useInView(flowRef, { once: true, amount: 0.18 });
  const [activeIndex, setActiveIndex] = useState(-1);
  const activeIndexRef = useRef(-1);
  const previousProgressRef = useRef(0);
  const progress = useMotionValue(0);
  const progressOpacity = useTransform(
    progress,
    [0, 0.035, 0.94, 1],
    [0, 1, 1, 0],
  );

  // Start once the section enters view, then keep cycling independent of scroll.
  // The connector fades out at the loop boundary so its reset is not visible.
  useEffect(() => {
    if (prefersReduced) {
      progress.set(0);
      activeIndexRef.current = -1;
      previousProgressRef.current = 0;
      const frame = requestAnimationFrame(() => setActiveIndex(-1));
      return () => cancelAnimationFrame(frame);
    }

    if (!isInView) return undefined;

    activeIndexRef.current = 0;
    previousProgressRef.current = 0;
    const frame = requestAnimationFrame(() => setActiveIndex(0));

    const playback = animate(progress, [0, 1], {
      duration: 10.4,
      ease: "linear",
      repeat: Infinity,
      repeatType: "loop",
    });

    return () => {
      cancelAnimationFrame(frame);
      playback.stop();
    };
  }, [isInView, prefersReduced, progress]);

  // Update React only when the active step changes, never on every animation frame.
  useMotionValueEvent(progress, "change", (latest) => {
    if (prefersReduced) return;

    const wrapped = latest < previousProgressRef.current - 0.5;
    previousProgressRef.current = latest;

    if (wrapped) {
      if (activeIndexRef.current !== 0) {
        activeIndexRef.current = 0;
        setActiveIndex(0);
      }
      return;
    }

    const nextIndex = Math.min(
      cleanupSteps.length - 1,
      Math.max(0, Math.floor(latest * cleanupSteps.length)),
    );

    if (nextIndex === activeIndexRef.current) return;

    activeIndexRef.current = nextIndex;
    setActiveIndex(nextIndex);
  });

  return (
    <motion.ol
      ref={flowRef}
      aria-label="A typical manual setup sequence"
      variants={listVariants}
      initial={prefersReduced ? "visible" : "hidden"}
      whileInView="visible"
      viewport={{ once: true, amount: 0.24 }}
      className="relative grid grid-cols-1 gap-y-7 lg:grid-cols-4 lg:gap-0"
    >
      {/* The trace is an editorial reading cue, never task completion. */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[22px] left-[22px] top-[22px] w-px bg-border/70 lg:hidden"
      >
        <motion.span
          className="absolute inset-0 origin-top bg-brand-primary"
          style={{ scaleY: prefersReduced ? 0 : progress, opacity: prefersReduced ? 0 : progressOpacity }}
        />
      </span>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-[12.5%] right-[12.5%] top-[22px] hidden h-px bg-border/70 lg:block"
      >
        <motion.span
          className="absolute inset-0 origin-left bg-brand-primary"
          style={{ scaleX: prefersReduced ? 0 : progress, opacity: prefersReduced ? 0 : progressOpacity }}
        />
      </span>

      {cleanupSteps.map(({ number, title, description, Icon, outcome }, index) => {
        const active = !prefersReduced && activeIndex === index;

        return (
          <motion.li
            key={number}
            variants={itemVariants}
            className="group relative flex min-w-0 items-start gap-4 lg:flex-col lg:items-center lg:gap-4 lg:px-4 lg:text-center"
          >
            <motion.span
              className={
                "relative z-10 flex size-11 shrink-0 items-center justify-center rounded-[4px] border bg-surface-raised text-muted shadow-[0_1px_0_rgba(20,19,15,0.025)] transition-colors duration-200 " +
                (active
                  ? "border-brand-primary/50 text-brand-primary ring-[3px] ring-brand-primary/[0.07]"
                  : outcome
                    ? "border-brand-primary/45 bg-brand-primary/[0.07] text-brand-primary"
                    : "border-border group-hover:border-brand-primary/35 group-hover:text-foreground")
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
                  strokeWidth="1.2"
                  pathLength={1}
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{
                    pathLength: active ? 1 : 0,
                    opacity: active ? 1 : 0,
                  }}
                  transition={{
                    pathLength: { duration: 0.86, ease: "linear" },
                    opacity: { duration: active ? 0.12 : 0.18 },
                  }}
                />
              </motion.svg>
              <CleanupStepIcon
                Icon={Icon}
                title={title}
                active={active}
                prefersReduced={prefersReduced}
              />
            </motion.span>

            <div className="min-w-0 pt-0.5 lg:pt-0">
              <div className="mb-1.5 flex flex-wrap items-baseline gap-x-2 gap-y-1 lg:justify-center">
                <span
                  className={
                    "font-mono text-[10px] tabular-nums " +
                    (outcome ? "text-brand-primary" : active ? "text-brand-primary" : "text-muted/65")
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
        );
      })}
    </motion.ol>
  );
}
