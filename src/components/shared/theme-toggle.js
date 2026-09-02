"use client";

import { useEffect, useState } from "react";
import { useTheme } from "@/lib/theme/theme-provider";
import { Moon, Sun } from "lucide-react";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time mount flag to avoid a hydration mismatch.
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <button
        type="button"
        aria-label="Toggle theme"
        className="inline-flex size-9 items-center justify-center rounded"
        disabled
      />
    );
  }

  const isDark = resolvedTheme === "dark";

  const toggleTheme = () => {
    const html = document.documentElement;
    const body = document.body;
    // Add transition class before toggling
    html.classList.add("theme-transitioning");
    // Quick fade out
    body.style.opacity = "0.85";
    body.style.transition = "opacity 150ms ease-out";
    setTheme(isDark ? "light" : "dark");
    // Fade back in after theme applies
    setTimeout(() => {
      body.style.opacity = "1";
    }, 100);
    // Remove transition class after full animation
    setTimeout(() => {
      html.classList.remove("theme-transitioning");
      body.style.transition = "";
      body.style.opacity = "";
    }, 350);
  };

  return (
    <button
      type="button"
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      onClick={toggleTheme}
      className="inline-flex size-9 items-center justify-center rounded text-muted transition-colors duration-200 hover:bg-surface hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
    >
      {isDark ? <Sun size={16} /> : <Moon size={16} />}
    </button>
  );
}
