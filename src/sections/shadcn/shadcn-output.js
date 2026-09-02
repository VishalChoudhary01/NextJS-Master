"use client";

import { motion } from "motion/react";
import { Check } from "lucide-react";
import { treeLines } from "./shadcn.data";

/* ── Motion variant ──────────────────────────────────────── */

const treeLineIn = {
  hidden: { opacity: 0, y: 6 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.35,
      ease: [0.22, 1, 0.36, 1],
      delay: 0.3 + i * 0.08,
    },
  }),
};

/* ── Component ───────────────────────────────────────────── */

export function ShadcnOutput({ prefersReduced }) {
  return (
    <div>
      <div className="mb-5 flex items-center gap-2">
        <span className="text-[11px] font-bold uppercase tracking-[0.15em] text-muted/60 dark:text-muted/70">
          Generated output
        </span>
      </div>

      <div className="rounded-lg border border-border/60 bg-surface-raised p-5 sm:p-6 dark:border-border/40 dark:bg-surface-raised/80">
        {/* Window chrome */}
        <div className="mb-4 flex items-center gap-2 border-b border-border/40 pb-3 dark:border-border/30">
          <span className="size-2.5 rounded-full bg-[#ff5f57]/70" />
          <span className="size-2.5 rounded-full bg-[#febc2e]/70" />
          <span className="size-2.5 rounded-full bg-[#28c840]/70" />
          <span className="ml-2 text-[11px] font-medium tracking-wide text-muted/50 dark:text-muted/60">
            components/
          </span>
        </div>

        {/* Tree — §66: progressive reveal, ≤16px movement */}
        <div className="font-mono text-[13px] leading-relaxed">
          {treeLines.map((line, i) => (
            <motion.div
              key={line.text}
              custom={i}
              variants={treeLineIn}
              initial={prefersReduced ? "visible" : "hidden"}
              whileInView="visible"
              viewport={{ once: true, amount: 0.5 }}
              className="flex items-center gap-1"
              style={{ paddingLeft: `${line.indent * 16}px` }}
            >
              {line.connector && (
                <span className="text-border/60 dark:text-border/50">
                  {line.connector}
                </span>
              )}
              <span
                className={
                  line.type === "dir"
                    ? "text-foreground/70 dark:text-foreground/60"
                    : "text-brand-primary/80 dark:text-brand-primary/70"
                }
              >
                {line.text}
              </span>
            </motion.div>
          ))}
        </div>

        {/* Summary */}
        <div className="mt-4 border-t border-border/40 pt-3 dark:border-border/30">
          <div className="flex items-center gap-2 text-[12px] text-muted/70 dark:text-muted/80">
            <Check
              size={12}
              className="text-brand-verified"
              strokeWidth={2.5}
              aria-hidden="true"
            />
            <span>3 primitives ready to use</span>
          </div>
        </div>
      </div>
    </div>
  );
}
