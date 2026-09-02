"use client";

import { motion } from "motion/react";
import { Terminal, Copy, Check } from "lucide-react";
import { installCommand } from "./final-cta.data";

/* -- Motion ------------------------------------------------ */

const codeReveal = {
  hidden: { opacity: 0, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
};

/* -- Component --------------------------------------------- */

export function CommandBlock({ copied, onCopy, prefersReduced }) {
  return (
    <motion.div variants={codeReveal} className="mt-8 w-full max-w-lg">
      <div className="group relative overflow-hidden rounded-lg border border-border/50 bg-surface-raised/80 shadow-[0_4px_24px_-4px_rgba(0,0,0,0.1)] dark:shadow-[0_4px_24px_-4px_rgba(0,0,0,0.4)]">
        {/* Window chrome */}
        <div className="flex items-center gap-2 border-b border-border/40 bg-surface/50 px-4 py-2">
          <span className="size-2 rounded-full bg-[#ff5f57]/70" />
          <span className="size-2 rounded-full bg-[#febc2e]/70" />
          <span className="size-2 rounded-full bg-[#28c840]/70" />
          <span className="ml-2 text-[10px] font-medium text-muted/50">
            terminal
          </span>
        </div>

        {/* Command */}
        <div className="flex items-center gap-3 px-4 py-3.5 sm:px-5 sm:py-4">
          <Terminal
            size={15}
            className="shrink-0 text-brand-primary/70"
            aria-hidden="true"
          />
          <code className="flex-1 overflow-x-auto whitespace-nowrap text-left text-[11px] font-medium tracking-tight text-foreground sm:text-[13px] md:text-[14px]">
            <span className="text-muted/50">$</span> {installCommand}
          </code>
          <button
            type="button"
            onClick={onCopy}
            className="flex size-8 shrink-0 items-center justify-center rounded text-muted/50 transition-colors duration-200 hover:bg-surface hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-1 focus-visible:ring-offset-background"
            aria-label={copied ? "Copied" : "Copy command"}
          >
            {copied ? (
              <Check size={14} className="text-brand-verified" />
            ) : (
              <Copy size={14} />
            )}
          </button>
        </div>
      </div>
    </motion.div>
  );
}
