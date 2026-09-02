"use client";

import { useState, useCallback } from "react";
import { motion } from "motion/react";
import { ArrowRight, Copy, Check } from "lucide-react";
import { AnimatedNumber } from "@/components/common/animated-number";

/* ── Motion variants ─────────────────────────────────────── */

const fadeUp = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
};

const eyebrowIn = {
  hidden: { opacity: 0, x: -12 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
  },
};

const lineGrow = {
  hidden: { scaleX: 0 },
  visible: {
    scaleX: 1,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: 0.1 },
  },
};

const wordReveal = {
  hidden: { opacity: 0, y: 18, filter: "blur(4px)" },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.5,
      ease: [0.22, 1, 0.36, 1],
      delay: 0.12 + i * 0.06,
    },
  }),
};

/* ── Component ───────────────────────────────────────────── */

/**
 * Left column content: eyebrow, word-by-word H1, description, CTAs, watch link, trust signal.
 *
 * Motion components here (except wordReveal) intentionally omit their own
 * `whileInView` / `initial` — they rely on the parent HeroSection grid's
 * `motion.div` variant propagation for coordinated stagger timing.
 */
const NPM_COMMAND = "npx create-nextjs-master@latest";

export function HeroContent({ prefersReduced, downloadCount, npmVersion }) {
  const headingText = "Build a Next.js project without the setup headache.";
  const [copied, setCopied] = useState(false);

  const handleCopy = useCallback(() => {
    navigator.clipboard.writeText(NPM_COMMAND).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }, []);

  return (
    <div className="flex flex-col gap-5 lg:col-span-7">
      {/* ── Eyebrow ───────────────────────────── */}
      <motion.div
        variants={eyebrowIn}
        className="flex items-center gap-3"
      >
        {/* Animated accent line */}
        <motion.span
          variants={lineGrow}
          className="block h-px w-8 origin-left bg-brand-primary"
        />
        <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-brand-primary">
          Next.js Project Generator
        </span>
      </motion.div>

      {/* ── H1 — word-by-word reveal ───────────── */}
      <h1
        id="hero-heading"
        className="text-[2.25rem] font-bold leading-[1.2] tracking-[-0.02em] text-foreground sm:text-[2.75rem] md:text-[3.25rem] lg:text-[3.75rem]"
        aria-label={headingText}
      >
        {headingText.split(" ").map((word, i) => (
          <motion.span
            key={i}
            custom={i}
            variants={wordReveal}
            initial={prefersReduced ? "visible" : "hidden"}
            whileInView="visible"
            viewport={{ once: true, amount: 0.5 }}
            className="inline-block mr-[0.3em]"
            style={{
              color: word === "without"
                ? "var(--color-brand-primary)"
                : undefined,
            }}
          >
            {word === "without" ? (
              <span className="relative">
                {word}
                <span className="absolute -bottom-1 left-0 h-[3px] w-full rounded-full bg-brand-primary/30" />
              </span>
            ) : (
              word
            )}
          </motion.span>
        ))}
      </h1>

      {/* Supporting copy — §28 */}
      <motion.p
        variants={fadeUp}
        className="max-w-[520px] text-base leading-[1.7] text-muted sm:text-lg"
      >
        Choose your project type, styling, and capabilities.
        Generate a ready-to-build foundation in minutes.
      </motion.p>

      {/* CTAs — §28, §30 */}
      <motion.div
        variants={fadeUp}
        className="flex flex-row flex-wrap items-center gap-3 pt-1"
      >
        <a
          href="#get-started"
          className="group inline-flex h-11 items-center justify-center gap-2 whitespace-nowrap rounded-[7px] bg-brand-primary px-6 text-[13px] font-semibold text-brand-primary-foreground transition-all duration-200 hover:brightness-110 active:scale-[0.98]"
        >
          Create a project
          <ArrowRight
            size={14}
            className="transition-transform duration-200 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </a>

        <a
          href="https://www.npmjs.com/package/nextjs-master-setup"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-11 items-center justify-center gap-2 whitespace-nowrap rounded border border-border bg-surface-raised px-6 text-[13px] font-medium text-foreground transition-all duration-200 hover:bg-surface active:scale-[0.98]"
        >
          View on npm
          <span className="text-[11px] opacity-50" aria-hidden="true">↗</span>
        </a>
      </motion.div>

      {/* Trust signal — §35: "✓ Published on npm · [count] downloads this month" */}
      <motion.div
        variants={fadeUp}
        className="flex items-center gap-3 text-[13px] text-muted"
        role="status"
        aria-label={
          downloadCount != null
            ? `Published on npm with ${downloadCount.toLocaleString("en-US")} downloads this month`
            : "Published on npm"
        }
      >
        <span className="flex items-center gap-1.5">
          <span className="inline-block size-1.5 rounded-full bg-brand-verified" aria-hidden="true" />
          <span>Published on npm</span>
        </span>
        {npmVersion && (
          <span className="inline-flex items-center gap-1.5 rounded border border-border/60 bg-surface-raised px-2 py-0.5 text-[11px] font-medium tabular-nums text-foreground/70">
            v{npmVersion}
          </span>
        )}
        {downloadCount != null && downloadCount > 0 && (
          <span className="flex items-center gap-1.5">
            <span className="text-border" aria-hidden="true">·</span>
            <AnimatedNumber value={downloadCount} className="tabular-nums" />
            <span>downloads this month</span>
          </span>
        )}
      </motion.div>

      {/* Video link — lightweight, scrolls to proof section */}
      <motion.div variants={fadeUp}>
        <a
          href="#real-run-title"
          className="group inline-flex items-center gap-2 text-[13px] font-medium text-muted transition-colors duration-200 hover:text-foreground"
        >
          <span className="inline-flex size-5 items-center justify-center rounded-full border border-border bg-surface-raised transition-colors duration-200 group-hover:border-brand-primary/50 group-hover:text-brand-primary">
            <svg width="8" height="10" viewBox="0 0 8 10" fill="currentColor" aria-hidden="true">
              <path d="M0.5 0.9C0.5 0.4 1.1 0.1 1.5 0.4L7.5 4.5C7.9 4.8 7.9 5.4 7.5 5.7L1.5 9.8C1.1 10.1 0.5 9.8 0.5 9.3V0.9Z" />
            </svg>
          </span>
          <span>See how it works</span>
          <span className="text-border" aria-hidden="true">·</span>
          <span className="text-muted/60">7 min · Chapters</span>
        </a>
      </motion.div>

      {/* npm command — compact, copyable technical control */}
      <motion.div variants={fadeUp}>
        <div className="inline-flex items-center gap-2 rounded-[6px] border border-border/50 bg-surface-raised/60 px-3 py-1.5 font-mono text-[12px] text-muted/70">
          <span className="text-foreground/30" aria-hidden="true">$</span>
          <span className="select-all text-foreground/70">{NPM_COMMAND}</span>
          <button
            type="button"
            onClick={handleCopy}
            className="ml-1 inline-flex size-5 shrink-0 items-center justify-center rounded text-muted/40 transition-colors duration-150 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-1 focus-visible:ring-offset-background"
            aria-label={copied ? "Copied" : "Copy command"}
          >
            {copied ? (
              <Check size={12} className="text-brand-verified" />
            ) : (
              <Copy size={12} />
            )}
          </button>
        </div>
      </motion.div>
    </div>
  );
}
