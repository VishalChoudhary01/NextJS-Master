"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useTheme } from "next-themes";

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
  const transitionRef = useRef(null);
  const appliedThemeRef = useRef(resolvedTheme);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (resolvedTheme) appliedThemeRef.current = resolvedTheme;
  }, [resolvedTheme]);

  useEffect(
    () => () => {
      const active = transitionRef.current;
      if (active?.timer) window.clearTimeout(active.timer);
      if (active?.onEnd && document.body) {
        document.body.removeEventListener("transitionend", active.onEnd);
      }
      document.documentElement.classList.remove("theme-transitioning");
    },
    []
  );

  if (!mounted || !resolvedTheme) {
    return (
      <button
        type="button"
        aria-label="Theme preference"
        disabled
        className="inline-flex size-9 items-center justify-center rounded-[3px]"
      />
    );
  }

  const isDark = resolvedTheme === "dark";

  function toggleTheme() {
    const currentTheme = appliedThemeRef.current || resolvedTheme;
    const nextTheme = currentTheme === "dark" ? "light" : "dark";
    appliedThemeRef.current = nextTheme;
    const root = document.documentElement;
    const body = document.body;
    const previous = transitionRef.current;

    if (previous?.timer) window.clearTimeout(previous.timer);
    if (previous?.onEnd) body.removeEventListener("transitionend", previous.onEnd);

    if (prefersReducedMotion) {
      root.classList.remove("theme-transitioning");
      root.classList.remove("light", "dark");
      root.classList.add(nextTheme);
      root.style.colorScheme = nextTheme;
      transitionRef.current = null;
      setTheme(nextTheme);
      return;
    }

    root.classList.add("theme-transitioning");
    root.classList.remove("light", "dark");
    root.classList.add(nextTheme);
    root.style.colorScheme = nextTheme;

    const finishTransition = () => {
      if (transitionRef.current?.finish !== finishTransition) return;
      const active = transitionRef.current;
      if (active.timer) window.clearTimeout(active.timer);
      body.removeEventListener("transitionend", active.onEnd);
      root.classList.remove("theme-transitioning");
      transitionRef.current = null;
    };

    const handleTransitionEnd = (event) => {
      if (event.target === body && event.propertyName === "background-color") {
        finishTransition();
      }
    };

    body.addEventListener("transitionend", handleTransitionEnd);
    const timer = window.setTimeout(finishTransition, 380);

    transitionRef.current = {
      timer,
      onEnd: handleTransitionEnd,
      finish: finishTransition,
    };

    setTheme(nextTheme);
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
