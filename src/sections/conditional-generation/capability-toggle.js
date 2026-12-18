"use client";

import { motion } from "motion/react";

/* ── Segmented toggle — §50-54 ───────────────────────────── */

export function CapabilityToggle({ activeChoice, onChoiceChange }) {
  return (
    <div className="flex justify-center">
      <div
        className="relative grid grid-cols-2 rounded-lg border border-border bg-surface p-[3px] sm:p-1 w-full max-w-[200px] sm:max-w-[240px] lg:max-w-[270px]"
        role="radiogroup"
        aria-label="Capability selection"
      >
        {/* Moving selection background — §51: layoutId preferred */}
        <motion.span
          layoutId="conditional-toggle-bg"
          className={
            "absolute z-0 w-[calc(50%_-_3px)] rounded-md bg-brand-primary inset-y-[3px] sm:inset-y-1 " +
            (activeChoice === "yes" ? "left-[3px]" : "left-1/2")
          }
          transition={{
            type: "tween",
            duration: 0.28,
            ease: [0.22, 1, 0.36, 1],
          }}
          aria-hidden="true"
        />

        {/* Yes button */}
        <button
          type="button"
          role="radio"
          aria-checked={activeChoice === "yes"}
          onClick={() => onChoiceChange("yes")}
          className="relative z-10 rounded-md px-3 sm:px-5 text-[11px] sm:text-[13px] font-semibold transition-colors duration-180 whitespace-nowrap h-9 sm:h-[46px] lg:h-12"
        >
          <span
            className={`transition-opacity duration-180 ${
              activeChoice === "yes"
                ? "text-brand-primary-foreground opacity-100"
                : "text-muted opacity-60 hover:opacity-100"
            }`}
          >
            Motion = Yes
          </span>
        </button>

        {/* No button */}
        <button
          type="button"
          role="radio"
          aria-checked={activeChoice === "no"}
          onClick={() => onChoiceChange("no")}
          className="relative z-10 rounded-md px-3 sm:px-5 text-[11px] sm:text-[13px] font-semibold transition-colors duration-180 whitespace-nowrap h-9 sm:h-[46px] lg:h-12"
        >
          <span
            className={`transition-opacity duration-180 ${
              activeChoice === "no"
                ? "text-brand-primary-foreground opacity-100"
                : "text-muted opacity-60 hover:opacity-100"
            }`}
          >
            Motion = No
          </span>
        </button>
      </div>
    </div>
  );
}
