"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { ArrowRight, Check, Copy, Play } from "lucide-react";
import { installCommand } from "@/sections/final-cta/final-cta.data";

export function HeroContent({ prefersReduced, downloadCount, npmVersion }) {
  const [copied, setCopied] = useState(false);

  async function copyCommand() {
    try {
      await navigator.clipboard.writeText(installCommand);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  const formattedDownloads =
    typeof downloadCount === "number"
      ? new Intl.NumberFormat("en-US", { notation: "compact", maximumFractionDigits: 1 }).format(downloadCount)
      : null;

  return (
    <motion.div
      initial={prefersReduced ? false : { opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
      className="w-full lg:col-span-5"
    >
      <div className="flex items-center gap-3">
        <span className="h-px w-7 shrink-0 bg-brand-primary" />
        <span className="font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-brand-primary sm:text-[11px]">
          Condition-driven Next.js generator
        </span>
      </div>

      <h1
        id="hero-heading"
        className="mt-6 max-w-[620px] text-[clamp(2.7rem,5.2vw,4.65rem)] font-semibold leading-[0.99] tracking-[-0.065em] text-foreground"
      >
        Build the project you need.
        <span className="mt-2 block text-brand-primary">
          Leave out what you don&apos;t.
        </span>
      </h1>

      <p className="mt-6 max-w-[520px] text-[15px] leading-[1.75] text-muted sm:text-[16px]">
        Choose your project type, language, styling and capabilities. Generate a focused Next.js foundation with only the architecture your choices require.
      </p>

      <div className="mt-7 flex flex-wrap items-center gap-3">
        <a
          href="#explore-wizard"
          className="group inline-flex min-h-11 items-center justify-center gap-2 rounded-[4px] bg-brand-primary px-5 py-3 text-[13px] font-semibold text-brand-primary-foreground transition-colors duration-150 hover:brightness-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        >
          Explore the wizard
          <ArrowRight size={15} className="transition-transform duration-150 group-hover:translate-x-0.5" aria-hidden="true" />
        </a>

        <a
          href="#real-run-title"
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-[4px] border border-border bg-surface-raised px-4 py-3 text-[13px] font-medium text-foreground transition-colors duration-150 hover:border-border-strong hover:bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        >
          <Play size={13} aria-hidden="true" />
          Watch the real CLI
        </a>
      </div>

      <div className="mt-7 flex w-full max-w-[480px] items-center gap-3 rounded-[6px] border border-border bg-surface-raised px-3.5 py-3">
        <span className="shrink-0 font-mono text-[12px] text-muted">$</span>
        <code className="min-w-0 flex-1 overflow-x-auto whitespace-nowrap text-[11px] text-foreground sm:text-[12px]">
          {installCommand}
        </code>
        <button
          type="button"
          onClick={copyCommand}
          aria-label={copied ? "Command copied" : "Copy install command"}
          className="inline-flex size-8 shrink-0 items-center justify-center rounded-[3px] text-muted transition-colors hover:bg-surface hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary"
        >
          {copied ? <Check size={15} className="text-brand-verified" /> : <Copy size={15} />}
        </button>
      </div>
      <p className="mt-2 min-h-5 text-[11px] text-muted" aria-live="polite">
        {copied ? "Command copied. Run it in your terminal." : "Run locally with npm, pnpm, Yarn or Bun."}
      </p>

      <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-[11px] text-muted">
        <span className="inline-flex items-center gap-2">
          <span className="size-1.5 rounded-full bg-brand-verified" aria-hidden="true" />
          Published on npm
        </span>
        {npmVersion ? (
          <span className="font-mono text-[10px] tabular-nums">v{npmVersion}</span>
        ) : null}
        {formattedDownloads ? (
          <span className="font-mono text-[10px] tabular-nums">{formattedDownloads} downloads last week</span>
        ) : null}
      </div>
    </motion.div>
  );
}
