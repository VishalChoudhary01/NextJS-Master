"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { ArrowRight, Check } from "lucide-react";

/* ── Motion variants ─────────────────────────────────────── */

const panelIn = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1], delay: 0.15 },
  },
};

const previewStagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.05, delayChildren: 0.25 } },
};

const lineIn = {
  hidden: { opacity: 0, y: 6 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.3, ease: [0.22, 1, 0.36, 1] },
  },
};

/* ── Preview data ────────────────────────────────────────── */

const PROJECT_TYPES = [
  { label: "Landing Page", active: true },
  { label: "Website", active: false },
  { label: "Dashboard", active: false },
];

const STYLING = [
  { label: "Tailwind CSS v4", active: true },
  { label: "Global CSS", active: false },
];

const CAPABILITIES = [
  { label: "Redux Toolkit", checked: true },
  { label: "TanStack Query", checked: true },
  { label: "Theme", checked: true },
  { label: "shadcn/ui", checked: true },
];

/* ── Component ───────────────────────────────────────────── */

export function GeneratorPreview({ prefersReduced }) {
  const [selectedProject, setSelectedProject] = useState(0);

  return (
    <motion.div
      variants={panelIn}
      initial={prefersReduced ? "visible" : "hidden"}
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      className="w-full"
    >
      <div className="overflow-hidden rounded-[6px] border border-border bg-surface-raised dark:border-border/60">
        {/* ── Window chrome — §31: ● ● ● new-project ──── */}
        <div className="flex items-center gap-2 border-b border-border/40 bg-surface/60 px-4 py-2.5">
          <span className="size-2.5 rounded-full bg-[#ff5f57]/70" />
          <span className="size-2.5 rounded-full bg-[#febc2e]/70" />
          <span className="size-2.5 rounded-full bg-[#28c840]/70" />
          <span className="ml-2 text-[11px] font-medium tracking-wide text-muted/50">
            new-project
          </span>
        </div>

        {/* ── Terminal content — monospace only for technical lines ── */}
        <motion.div
          variants={previewStagger}
          initial={prefersReduced ? "visible" : "hidden"}
          whileInView="visible"
          viewport={{ once: true }}
          className="p-4 font-mono text-[12px] leading-relaxed sm:p-5 sm:text-[13px]"
        >
          {/* Prompt — §31: $ configure project */}
          <motion.div variants={lineIn} className="mb-3 text-muted/60">
            $ configure project
          </motion.div>

          {/* ── What are you building? — §31 ────────── */}
          <motion.div variants={lineIn} className="mb-1.5">
            <span className="text-foreground/40">?</span>{" "}
            <span className="font-semibold uppercase tracking-wider text-foreground/70">
              What are you building?
            </span>
          </motion.div>
          <motion.div variants={lineIn} className="mb-4 ml-1 flex flex-col">
            {PROJECT_TYPES.map((type, i) => (
              <button
                key={type.label}
                type="button"
                onClick={() => setSelectedProject(i)}
                className={`group flex items-center gap-2.5 rounded px-2.5 py-[5px] text-left transition-all duration-150 ${
                  selectedProject === i
                    ? "bg-brand-primary/[0.07] text-brand-primary border-l-2 border-l-brand-primary pl-2"
                    : "text-muted hover:text-foreground border-l-2 border-l-transparent pl-2"
                }`}
              >
                <span className={`text-brand-primary transition-opacity duration-150 ${
                  selectedProject === i ? "opacity-100" : "opacity-0 group-hover:opacity-40"
                }`}>
                  ›
                </span>
                <span className="text-[13px]">{type.label}</span>
              </button>
            ))}
          </motion.div>

          {/* ── Styling — §31 ─────────────────────── */}
          <motion.div variants={lineIn} className="mb-1.5">
            <span className="text-foreground/40">?</span>{" "}
            <span className="font-semibold uppercase tracking-wider text-foreground/70">
              Styling
            </span>
          </motion.div>
          <motion.div variants={lineIn} className="mb-4 ml-1 flex flex-col">
            {STYLING.map((opt, i) => (
              <div
                key={opt.label}
                className={`flex items-center gap-2.5 rounded px-2.5 py-[5px] ${
                  i === 0
                    ? "bg-brand-primary/[0.07] text-brand-primary border-l-2 border-l-brand-primary pl-2"
                    : "text-muted border-l-2 border-l-transparent pl-2"
                }`}
              >
                <span className={`text-brand-primary ${i === 0 ? "opacity-100" : "opacity-0"}`}>
                  ›
                </span>
                <span className="text-[13px]">{opt.label}</span>
              </div>
            ))}
          </motion.div>

          {/* ── Capabilities — §31: ✓ checks ──────── */}
          <motion.div variants={lineIn} className="mb-1.5">
            <span className="text-foreground/40">?</span>{" "}
            <span className="font-semibold uppercase tracking-wider text-foreground/70">
              Capabilities
            </span>
          </motion.div>
          <motion.div variants={lineIn} className="mb-4 ml-1 flex flex-col">
            {CAPABILITIES.map((cap) => (
              <div
                key={cap.label}
                className="flex items-center gap-2.5 px-2.5 py-[5px] text-foreground/70"
              >
                <Check
                  size={12}
                  className={`shrink-0 ${cap.checked ? "text-brand-verified" : "text-border"}`}
                  strokeWidth={2.5}
                  aria-hidden="true"
                />
                <span className="text-[13px]">{cap.label}</span>
              </div>
            ))}
          </motion.div>

          {/* ── Divider — §31 ─────────────────────── */}
          <motion.div variants={lineIn} className="mb-3 border-t border-border/40" />

          {/* ── Summary — §31: ✓ 4 capabilities selected ── */}
          <motion.div variants={lineIn} className="mb-2 text-muted/60">
            <Check size={12} className="mr-1.5 inline text-brand-verified" strokeWidth={2.5} aria-hidden="true" />
            4 capabilities selected
          </motion.div>

          {/* ── Ready prompt — §31: $ ready to generate ── */}
          <motion.div variants={lineIn} className="mb-4 text-muted/60">
            $ ready to generate
          </motion.div>

          {/* ── Generate button — §31: [ Generate → ] ── */}
          <motion.div variants={lineIn}>
            <button
              type="button"
              className="inline-flex items-center gap-2 rounded bg-brand-primary px-4 py-2 text-[12px] font-semibold text-brand-primary-foreground shadow-[0_1px_2px_rgba(0,0,0,0.06)] transition-all duration-200 hover:brightness-110 hover:shadow-[0_2px_4px_rgba(0,0,0,0.08)] active:scale-[0.97] sm:text-[13px]"
            >
              Generate
              <ArrowRight size={13} aria-hidden="true" />
            </button>
          </motion.div>
        </motion.div>
      </div>
    </motion.div>
  );
}
