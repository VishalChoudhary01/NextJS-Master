"use client";

import { useReducedMotion, motion } from "motion/react";
import { cliChapters } from "@/data/media";
import { ArrowRight } from "lucide-react";

/* ── Motion variant — §25 ────────────────────────────────── */

/* §25: chapters — 60–80ms stagger */
const chapterIn = {
  hidden: { opacity: 0, y: 8 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.4,
      ease: [0.22, 1, 0.36, 1],
      delay: 0.15 + i * 0.07,
    },
  }),
};

/* ── Component ───────────────────────────────────────────── */

export function ChapterList({
  activeId,
  onSeek,
  variant = "desktop",
}) {
  const prefersReduced = useReducedMotion();

  /* ── Tablet: horizontal strip — §48N ──────────────── */
  if (variant === "horizontal-strip") {
    return (
      <div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1">
        {cliChapters.map((ch) => {
          const isActive = ch.id === activeId;
          return (
            <button
              key={ch.id}
              type="button"
              onClick={() => onSeek(ch)}
              className={`group flex min-w-[112px] shrink-0 flex-col items-center gap-1.5 rounded-[4px] border border-transparent px-2 py-2.5 text-center transition-all duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                isActive
                  ? "bg-brand-primary/[0.08] text-brand-primary shadow-[inset_0_0_0_1px_rgba(37,99,235,0.12),0_1px_3px_rgba(37,99,235,0.08)]"
                  : "text-muted hover:text-foreground hover:bg-surface/50"
              }`}
              aria-label={`Jump video to ${ch.label}`}
            >
              <span
                className={`text-[11px] font-bold tabular-nums ${
                  isActive ? "text-brand-primary" : "text-muted/40"
                }`}
              >
                {ch.num}
              </span>
              <span className="text-[11px] font-medium leading-tight">
                {ch.label}
              </span>
            </button>
          );
        })}
      </div>
    );
  }

  /* ── Mobile: compact vertical — §48O, §48P ────────── */
  if (variant === "compact-vertical") {
    return (
      <div className="flex flex-col">
        {cliChapters.map((ch, i) => {
          const isActive = ch.id === activeId;
          const activeIdx = cliChapters.findIndex((c) => c.id === activeId);
          const isPast = activeIdx > i;
          return (
            <button
              key={ch.id}
              type="button"
              onClick={() => onSeek(ch)}
              className={`group relative flex items-center gap-3 px-3 py-3 text-left transition-all duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                isActive
                  ? "bg-brand-primary/[0.06] rounded-lg"
                  : "hover:bg-surface/40 rounded-lg"
              }`}
              aria-label={`Jump video to ${ch.label}`}
            >
              {/* Number box — fixed width, no shifting */}
              <span
                className={`inline-flex size-8 shrink-0 items-center justify-center rounded-lg text-[10px] font-bold tabular-nums transition-all duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  isActive
                    ? "border border-brand-primary/30 bg-brand-primary/10 text-brand-primary shadow-[0_0_10px_rgba(37,99,235,0.12)]"
                    : isPast
                      ? "border border-brand-verified/25 bg-brand-verified/[0.06] text-brand-verified"
                      : "border border-border/60 bg-surface-raised text-foreground/60 group-hover:border-border group-hover:text-foreground/80"
                }`}
              >
                {ch.num}
              </span>
              {/* Label + indicator */}
              <span className="flex flex-1 items-center gap-2 min-w-0">
                <span
                  className={`text-[14px] truncate transition-all duration-100 ${
                    isActive ? "font-semibold text-foreground" : isPast ? "font-medium text-foreground/75" : "font-medium text-foreground/65 group-hover:text-foreground"
                  }`}
                >
                  {ch.label}
                </span>
                {isActive && (
                  <span className="relative flex size-2 shrink-0 items-center justify-center">
                    <span className="absolute size-2 animate-ping rounded-full bg-brand-primary/25" aria-hidden="true" />
                    <span className="relative size-1 rounded-full bg-brand-primary" />
                  </span>
                )}
              </span>
            </button>
          );
        })}
      </div>
    );
  }

  /* ── Desktop: chapter list with connectors — §48E, §48F, §48M ── */
  return (
    <ul className="flex flex-col gap-0" role="list">
      {cliChapters.map((ch, i) => {
        const isActive = ch.id === activeId;
        const activeIdx = cliChapters.findIndex((c) => c.id === activeId);
        const isPast = activeIdx > i;

        return (
          <motion.li
            key={ch.id}
            custom={i}
            variants={chapterIn}
            initial={prefersReduced ? "visible" : "hidden"}
            whileInView="visible"
            viewport={{ once: true, amount: 0.5 }}
            className="relative"
          >
            {/* Connector line — §48F: 1px, completed=future=border */}
            {i < cliChapters.length - 1 && (
              <div
                className="absolute left-[30px] top-[36px] z-0 h-[calc(100%-12px)] w-px"
                aria-hidden="true"
              >
                <div
                  className={`h-full w-full transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isPast
                      ? "bg-gradient-to-b from-brand-primary/50 to-brand-primary/25"
                      : "bg-border/40"
                  }`}
                />
              </div>
            )}

            <button
              type="button"
              onClick={() => onSeek(ch)}
              className={`group relative z-10 flex w-full items-center gap-4 rounded-lg py-3.5 pl-3 pr-4 text-left transition-all duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                isActive
                  ? "bg-brand-primary/[0.06] shadow-[inset_0_0_0_1px_rgba(37,99,235,0.1)]"
                  : "hover:bg-surface/50 hover:shadow-[inset_0_0_0_1px_rgba(255,255,255,0.04)]"
              }`}
              aria-label={`Jump video to ${ch.label}`}
            >
              {/* Number box — premium glow on active */}
              <span
                className={`relative z-10 inline-flex size-9 shrink-0 items-center justify-center rounded-lg text-[11px] font-bold tabular-nums transition-all duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  isActive
                    ? "border border-brand-primary/30 bg-background text-brand-primary shadow-[0_0_12px_rgba(37,99,235,0.15),inset_0_1px_0_rgba(255,255,255,0.05)]"
                    : isPast
                      ? "border border-brand-verified/25 bg-background text-brand-verified shadow-[inset_0_1px_0_rgba(255,255,255,0.03)]"
                      : "border border-border/70 bg-background text-foreground/60 group-hover:border-border group-hover:text-foreground/80 group-hover:shadow-[0_1px_2px_rgba(0,0,0,0.06)]"
                }`}
              >
                {ch.num}
              </span>

              {/* Label + hover arrow — §48M */}
              <span className="flex flex-1 items-center gap-2">
                <span
                  className={`text-[15px] transition-all duration-100 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isActive
                      ? "font-semibold text-foreground"
                      : isPast
                        ? "font-medium text-foreground/75"
                        : "text-foreground/70 group-hover:text-foreground group-hover:font-medium"
                  }`}
                >
                  {ch.label}
                </span>

                {/* Hover arrow — §48M */}
                {!prefersReduced && (
                  <ArrowRight
                    size={13}
                    className={`shrink-0 transition-all duration-100 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isActive
                        ? "translate-x-0 text-brand-primary opacity-100"
                        : "-translate-x-1 text-brand-primary opacity-0 group-hover:translate-x-0 group-hover:opacity-80"
                    }`}
                    aria-hidden="true"
                  />
                )}
              </span>

              {/* Active indicator — pulsing dot */}
              {isActive && (
                <span className="relative flex size-2.5 shrink-0 items-center justify-center">
                  <span className="absolute size-2.5 animate-ping rounded-full bg-brand-primary/30" aria-hidden="true" />
                  <span className="relative size-1.5 rounded-full bg-brand-primary shadow-[0_0_6px_rgba(37,99,235,0.5)]" />
                </span>
              )}

              {/* Past indicator — subtle check */}
              {isPast && !isActive && (
                <span className="size-2 shrink-0 rounded-full border border-brand-verified/40 bg-brand-verified/20" aria-hidden="true" />
              )}
            </button>
          </motion.li>
        );
      })}
    </ul>
  );
}
