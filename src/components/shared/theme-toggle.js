"use client";

import { useEffect, useRef } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { SunMoon } from "lucide-react";
import { useTheme } from "@/lib/theme/theme-provider";

function SolidThemeGlyph({ isDark }) {
  if (isDark) {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24" width="19" height="19">
        <path
          fill="currentColor"
          d="M19.28 14.63A8.34 8.34 0 0 1 9.37 4.72a8.72 8.72 0 1 0 9.91 9.91Z"
        />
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
  const prefersReducedMotion = useReducedMotion();
  const transitionTimerRef = useRef(null);
  const appliedThemeRef = useRef(resolvedTheme || "light");

  useEffect(() => {
    if (resolvedTheme) appliedThemeRef.current = resolvedTheme;
  }, [resolvedTheme]);

  useEffect(() => {
    return () => {
      if (transitionTimerRef.current) {
        window.clearTimeout(transitionTimerRef.current);
      }
      document.documentElement.classList.remove("theme-transitioning");
    };
  }, []);

  const isResolved = resolvedTheme === "light" || resolvedTheme === "dark";
  const isDark = resolvedTheme === "dark";

  function toggleTheme() {
    const currentTheme = appliedThemeRef.current || resolvedTheme || "light";
    const nextTheme = currentTheme === "dark" ? "light" : "dark";
    const root = document.documentElement;

    // next-themes owns the .light/.dark classes and persistence. This class
    // only enables transitions before next-themes applies the new class.
    if (transitionTimerRef.current) {
      window.clearTimeout(transitionTimerRef.current);
      transitionTimerRef.current = null;
    }

    if (prefersReducedMotion) {
      root.classList.remove("theme-transitioning");
    } else {
      root.classList.add("theme-transitioning");
      transitionTimerRef.current = window.setTimeout(() => {
        root.classList.remove("theme-transitioning");
        transitionTimerRef.current = null;
      }, 340);
    }

    appliedThemeRef.current = nextTheme;
    setTheme(nextTheme);
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={
        isResolved
          ? isDark
            ? "Switch to light mode"
            : "Switch to dark mode"
          : "Switch theme"
      }
      aria-pressed={isResolved ? isDark : undefined}
      title={
        isResolved
          ? isDark
            ? "Switch to light mode"
            : "Switch to dark mode"
          : "Switch theme"
      }
      className="inline-flex size-9 items-center justify-center rounded-[3px] text-foreground/80 transition-colors duration-150 hover:bg-surface hover:text-brand-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
    >
      {isResolved ? (
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={isDark ? "sun" : "moon"}
            initial={
              prefersReducedMotion
                ? false
                : { opacity: 0, rotate: -12, scale: 0.92 }
            }
            animate={{ opacity: 1, rotate: 0, scale: 1 }}
            exit={
              prefersReducedMotion
                ? undefined
                : { opacity: 0, rotate: 12, scale: 0.92 }
            }
            transition={{ duration: 0.17, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex"
          >
            <SolidThemeGlyph isDark={isDark} />
          </motion.span>
        </AnimatePresence>
      ) : (
        <SunMoon size={19} strokeWidth={1.8} aria-hidden="true" />
      )}
    </button>
  );
}
