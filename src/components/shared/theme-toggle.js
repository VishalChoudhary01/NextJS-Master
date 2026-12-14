"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useTheme } from "@/lib/theme/theme-provider";

function SolidThemeGlyph({ isDark }) {
  if (isDark) {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24" width="19" height="19">
        <path fill="currentColor" d="M19.28 14.63A8.34 8.34 0 0 1 9.37 4.72a8.72 8.72 0 1 0 9.91 9.91Z" />
      </svg>
    );
  }

  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" width="19" height="19">
      <circle cx="12" cy="12" r="4.2" fill="currentColor" />
      <rect x="11" y="1.5" width="2" height="4" rx="1" fill="currentColor" />
      <rect x="11" y="18.5" width="2" height="4" rx="1" fill="currentColor" />
      <rect x="18.5" y="11" width="4" height="2" rx="1" fill="currentColor" />
      <rect x="1.5" y="11" width="4" height="2" rx="1" fill="currentColor" />
      <rect x="17.05" y="3.55" width="2" height="4" rx="1" transform="rotate(45 18.05 5.55)" fill="currentColor" />
      <rect x="4.95" y="16.45" width="2" height="4" rx="1" transform="rotate(45 5.95 18.45)" fill="currentColor" />
      <rect x="16.45" y="17.05" width="4" height="2" rx="1" transform="rotate(45 18.45 18.05)" fill="currentColor" />
      <rect x="3.55" y="4.95" width="4" height="2" rx="1" transform="rotate(45 5.55 5.95)" fill="currentColor" />
    </svg>
  );
}

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => setMounted(true), []);

  if (!mounted) {
    return (
      <button type="button" aria-label="Theme preference" disabled className="inline-flex size-9 items-center justify-center rounded-[3px]" />
    );
  }

  const isDark = resolvedTheme === "dark";

  function toggleTheme() {
    const root = document.documentElement;
    if (!prefersReducedMotion) root.classList.add("theme-transitioning");
    setTheme(isDark ? "light" : "dark");

    if (!prefersReducedMotion) {
      window.setTimeout(() => root.classList.remove("theme-transitioning"), 320);
    }
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      aria-pressed={isDark}
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className="inline-flex size-9 items-center justify-center rounded-[3px] text-foreground/80 transition-colors duration-150 hover:bg-surface hover:text-brand-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={isDark ? "sun" : "moon"}
          initial={prefersReducedMotion ? false : { opacity: 0, rotate: -12, scale: 0.92 }}
          animate={{ opacity: 1, rotate: 0, scale: 1 }}
          exit={prefersReducedMotion ? undefined : { opacity: 0, rotate: 12, scale: 0.92 }}
          transition={{ duration: 0.17, ease: [0.22, 1, 0.36, 1] }}
          className="inline-flex"
        >
          <SolidThemeGlyph isDark={isDark} />
        </motion.span>
      </AnimatePresence>
    </button>
  );
}
