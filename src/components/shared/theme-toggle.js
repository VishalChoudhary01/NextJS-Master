"use client";

import { useLayoutEffect, useRef } from "react";
import { motion, useReducedMotion } from "motion/react";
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
  const activeTransitionRef = useRef(null);
  const appliedThemeRef = useRef(resolvedTheme ?? null);

  useLayoutEffect(() => {
    if (resolvedTheme) appliedThemeRef.current = resolvedTheme;
  }, [resolvedTheme]);

  const isResolved = resolvedTheme === "light" || resolvedTheme === "dark";
  const isDark = resolvedTheme === "dark";

  function toggleTheme(event) {
    const root = document.documentElement;
    const currentTheme =
      appliedThemeRef.current ??
      (root.classList.contains("dark") ? "dark" : "light");
    const nextTheme = currentTheme === "dark" ? "light" : "dark";

    // Keep the requested destination current even if another click arrives
    // before an in-flight View Transition has finished its update callback.
    appliedThemeRef.current = nextTheme;

    if (
      prefersReducedMotion ||
      typeof document.startViewTransition !== "function"
    ) {
      setTheme(nextTheme);
      return;
    }

    const bounds = event.currentTarget.getBoundingClientRect();
    root.style.setProperty(
      "--theme-reveal-x",
      `${bounds.left + bounds.width / 2}px`,
    );
    root.style.setProperty(
      "--theme-reveal-y",
      `${bounds.top + bounds.height / 2}px`,
    );

    try {
      const transition = document.startViewTransition(() => {
        // Read the latest intent so rapid repeated clicks cannot apply a stale
        // theme after a newer request has already been made.
        setTheme(appliedThemeRef.current ?? nextTheme);
      });

      activeTransitionRef.current = transition;

      const cleanup = () => {
        if (activeTransitionRef.current !== transition) return;
        activeTransitionRef.current = null;
        root.style.removeProperty("--theme-reveal-x");
        root.style.removeProperty("--theme-reveal-y");
      };

      void transition.finished.then(cleanup, cleanup);
    } catch {
      // Unsupported or interrupted View Transitions fall back to an immediate
      // palette update. The theme itself never waits for the animation.
      setTheme(appliedThemeRef.current ?? nextTheme);
      root.style.removeProperty("--theme-reveal-x");
      root.style.removeProperty("--theme-reveal-y");
    }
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
        <motion.span
          key={isDark ? "moon" : "sun"}
          initial={prefersReducedMotion ? false : { opacity: 0, rotate: -12, scale: 0.9 }}
          animate={{ opacity: 1, rotate: 0, scale: 1 }}
          transition={{ duration: 0.14, ease: [0.22, 1, 0.36, 1] }}
          className="inline-flex"
        >
          <SolidThemeGlyph isDark={isDark} />
        </motion.span>
      ) : (
        <SunMoon size={19} strokeWidth={1.8} aria-hidden="true" />
      )}
    </button>
  );
}
