"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { WiMoonAltWaxingCrescent4 } from "react-icons/wi";
import { IoSunny } from "react-icons/io5";
import { SunMoon } from "lucide-react";
import { useTheme } from "@/lib/theme/theme-provider";

const iconVariants = {
  enter: (direction) => ({
    opacity: 0,
    x: direction * 16,
    scale: 0.82,
    rotate: direction * 7,
  }),
  center: {
    opacity: 1,
    x: 0,
    scale: 1,
    rotate: 0,
  },
  exit: (direction) => ({
    opacity: 0,
    x: direction * 16,
    scale: 0.86,
    rotate: direction * 4,
  }),
};

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const prefersReducedMotion = useReducedMotion();
  const activeTransitionRef = useRef(null);
  const appliedThemeRef = useRef(resolvedTheme ?? null);
  const [travelDirection, setTravelDirection] = useState(
    resolvedTheme === "dark" ? 1 : -1,
  );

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

    // The sun and moon enter from the direction of travel. Keep this intent
    // in sync with the destination even when the user clicks rapidly.
    setTravelDirection(nextTheme === "dark" ? -1 : 1);

    // Record the latest intent immediately so a rapid follow-up click never
    // replays an outdated destination theme.
    appliedThemeRef.current = nextTheme;

    if (
      prefersReducedMotion ||
      typeof document.startViewTransition !== "function" ||
      typeof root.animate !== "function"
    ) {
      setTheme(nextTheme);
      return;
    }

    const bounds = event.currentTarget.getBoundingClientRect();
    const x = bounds.left + bounds.width / 2;
    const y = bounds.top + bounds.height / 2;
    const farthestCorner = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y),
    );
    const endRadius = Math.ceil(farthestCorner + 2);

    try {
      const transition = document.startViewTransition(() => {
        setTheme(appliedThemeRef.current ?? nextTheme);
      });

      activeTransitionRef.current = transition;

      // Animate the incoming snapshot only after the browser has created its
      // pseudo-element tree. The outgoing theme remains fully visible below it.
      void transition.ready
        .then(() => {
          if (activeTransitionRef.current !== transition) return;

          return root.animate(
            {
              clipPath: [
                "circle(0px at " + x + "px " + y + "px)",
                "circle(" + endRadius + "px at " + x + "px " + y + "px)",
              ],
            },
            {
              duration: 560,
              easing: "cubic-bezier(0.16, 1, 0.3, 1)",
              fill: "both",
              pseudoElement: "::view-transition-new(root)",
            },
          );
        })
        .catch(() => {
          // A skipped transition still leaves the synchronously updated theme
          // in place; no timer or delayed palette fallback is required.
        });

      const cleanup = () => {
        if (activeTransitionRef.current === transition) {
          activeTransitionRef.current = null;
        }
      };

      void transition.finished.then(cleanup, cleanup);
    } catch {
      // The theme state is more important than the optional reveal.
      setTheme(appliedThemeRef.current ?? nextTheme);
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
      className="group inline-flex size-10 shrink-0 items-center justify-center bg-transparent p-0 text-brand-primary transition-colors duration-200 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
    >
      {isResolved ? (
        <span className="relative inline-flex size-8 shrink-0 items-center justify-center overflow-hidden">
          <AnimatePresence
            initial={false}
            mode="sync"
            custom={travelDirection}
          >
            <motion.span
              key={isDark ? "moon" : "sun"}
              custom={travelDirection}
              variants={iconVariants}
              initial={prefersReducedMotion ? false : "enter"}
              animate="center"
              exit={prefersReducedMotion ? { opacity: 0 } : "exit"}
              transition={
                prefersReducedMotion
                  ? { duration: 0.01 }
                  : {
                      type: "spring",
                      stiffness: 390,
                      damping: 34,
                      mass: 0.72,
                    }
              }
              className="absolute inset-0 inline-flex items-center justify-center will-change-transform"
            >
              {isDark ? (
                <WiMoonAltWaxingCrescent4
                  size={20}
                  aria-hidden="true"
                  focusable="false"
                />
              ) : (
                <IoSunny
                  size={20}
                  aria-hidden="true"
                  focusable="false"
                />
              )}
            </motion.span>
          </AnimatePresence>
        </span>
      ) : (
        <SunMoon size={20} strokeWidth={1.8} aria-hidden="true" />
      )}
    </button>
  );
}
