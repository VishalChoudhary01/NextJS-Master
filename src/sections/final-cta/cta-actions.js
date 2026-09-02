"use client";

import { motion } from "motion/react";
import { Check, ArrowRight } from "lucide-react";

/* -- Motion ------------------------------------------------ */

const fadeUp = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
};

/* -- NPM Icon ---------------------------------------------- */

function NpmIcon({ className }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M1.763 0C.786 0 0 .786 0 1.763v20.474C0 23.214.786 24 1.763 24h20.474c.977 0 1.763-.786 1.763-1.763V1.763C24 .786 23.214 0 22.237 0zM5.13 5.323l8.06 13.936h-3.304l-4.756-8.17v8.17H3.833V5.323h1.298zm12.868 0v3.304h-3.304v3.305h3.304v3.304h-4.957V5.323h4.957z" />
    </svg>
  );
}

/* -- Component --------------------------------------------- */

export function CtaActions({ copied, onCopy, prefersReduced }) {
  return (
    <>
      {/* Primary CTA — copy install command */}
      <motion.div variants={fadeUp} className="mt-6">
        <button
          type="button"
          onClick={onCopy}
          className="group inline-flex items-center justify-center gap-2.5 rounded-lg bg-brand-primary px-8 py-3.5 text-[14px] font-semibold text-brand-primary-foreground shadow-[0_2px_12px_-2px_var(--color-brand-primary)] transition-all duration-200 hover:brightness-110 hover:shadow-[0_4px_20px_-2px_var(--color-brand-primary)] active:scale-[0.98]"
        >
          {copied ? (
            <>
              <Check size={15} className="text-white" />
              Copied!
            </>
          ) : (
            <>
              Copy install command
              <ArrowRight
                size={15}
                className="transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </>
          )}
        </button>
      </motion.div>

      {/* npm link button */}
      <motion.div variants={fadeUp} className="mt-4">
        <a
          href="https://www.npmjs.com/package/nextjs-master-setup"
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-2.5 rounded-lg border border-border/60 bg-surface-raised/60 px-6 py-3 text-[13px] font-medium text-foreground/80 transition-all duration-200 hover:border-border hover:bg-surface hover:text-foreground active:scale-[0.98]"
        >
          <NpmIcon className="size-4 text-[#CB3837]" />
          View on npm
          <ArrowRight
            size={13}
            className="text-muted/40 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-muted/60"
            aria-hidden="true"
          />
        </a>
      </motion.div>
    </>
  );
}
