"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/lib/theme/theme-provider";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <button
        type="button"
        aria-label="Theme preference"
        className="inline-flex size-9 items-center justify-center rounded-[4px] border border-transparent"
        disabled
      />
    );
  }

  const isDark = resolvedTheme === "dark";

  function toggleTheme() {
    const root = document.documentElement;

    if (!prefersReducedMotion) {
      root.classList.add("theme-transitioning");
    }

    setTheme(isDark ? "light" : "dark");

    if (!prefersReducedMotion) {
      window.setTimeout(() => {
        root.classList.remove("theme-transitioning");
      }, 320);
    }
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      aria-pressed={isDark}
      className="inline-flex size-9 items-center justify-center rounded-[4px] border border-transparent text-muted transition-colors duration-150 hover:border-border hover:bg-surface hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={isDark ? "sun" : "moon"}
          initial={prefersReducedMotion ? false : { opacity: 0, rotate: -20, scale: 0.88 }}
          animate={{ opacity: 1, rotate: 0, scale: 1 }}
          exit={prefersReducedMotion ? undefined : { opacity: 0, rotate: 20, scale: 0.88 }}
          transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
          className="inline-flex"
        >
          {isDark ? <Sun size={17} strokeWidth={1.8} /> : <Moon size={17} strokeWidth={1.8} />}
        </motion.span>
      </AnimatePresence>
    </button>
  );
}
