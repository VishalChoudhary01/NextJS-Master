"use client";

import { createContext, useContext, useState, useEffect, useCallback, useMemo } from "react";

const ThemeContext = createContext({
  theme: "system",
  resolvedTheme: "light",
  setTheme: () => {},
  themes: ["light", "dark", "system"],
});

export function useTheme() {
  return useContext(ThemeContext);
}

function getSystemTheme() {
  if (typeof window === "undefined") return "light";
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function applyTheme(theme, attribute = "class") {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  const resolved = theme === "system" ? getSystemTheme() : theme;

  if (attribute === "class") {
    root.classList.remove("light", "dark");
    root.classList.add(resolved);
  } else {
    root.setAttribute(attribute, resolved);
  }

  root.style.colorScheme = resolved;
}

export function ThemeProvider({
  children,
  attribute = "class",
  defaultTheme = "system",
  storageKey = "theme",
  enableSystem = true,
  disableTransitionOnChange = false,
}) {
  const [theme, setThemeState] = useState(defaultTheme);
  const [resolvedTheme, setResolvedTheme] = useState(() => {
    if (typeof document !== "undefined" && attribute === "class") {
      return document.documentElement.classList.contains("dark") ? "dark" : "light";
    }
    return defaultTheme === "system" ? "light" : defaultTheme;
  });

  const setTheme = useCallback(
    (newTheme) => {
      setThemeState(newTheme);
      try {
        localStorage.setItem(storageKey, newTheme);
      } catch {}

      if (disableTransitionOnChange) {
        const style = document.createElement("style");
        style.textContent =
          "*,*::before,*::after{-webkit-transition:none!important;-moz-transition:none!important;-o-transition:none!important;-ms-transition:none!important;transition:none!important}";
        document.head.appendChild(style);
        // Force reflow then remove
        void document.body.offsetHeight;
        setTimeout(() => document.head.removeChild(style), 1);
      }

      applyTheme(newTheme, attribute);
      const resolved = newTheme === "system" ? getSystemTheme() : newTheme;
      setResolvedTheme(resolved);
    },
    [attribute, storageKey, disableTransitionOnChange]
  );

  // Initialize theme from localStorage (client-side only)
  useEffect(() => {
    let stored;
    try {
      stored = localStorage.getItem(storageKey) || undefined;
    } catch {}

    const initial = stored || defaultTheme;
    setThemeState(initial);
    applyTheme(initial, attribute);
    const resolved = initial === "system" ? getSystemTheme() : initial;
    setResolvedTheme(resolved);
  }, [storageKey, defaultTheme, attribute]);

  // Listen for system theme changes
  useEffect(() => {
    if (!enableSystem) return;
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const handler = () => {
      if (theme === "system") {
        const resolved = getSystemTheme();
        setResolvedTheme(resolved);
        applyTheme("system", attribute);
      }
    };
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, [theme, enableSystem, attribute]);

  // Sync across tabs
  useEffect(() => {
    const handler = (e) => {
      if (e.key === storageKey) {
        const val = e.newValue || defaultTheme;
        setThemeState(val);
        applyTheme(val, attribute);
        const resolved = val === "system" ? getSystemTheme() : val;
        setResolvedTheme(resolved);
      }
    };
    window.addEventListener("storage", handler);
    return () => window.removeEventListener("storage", handler);
  }, [storageKey, defaultTheme, attribute]);

  const value = useMemo(
    () => ({
      theme,
      resolvedTheme,
      setTheme,
      themes: enableSystem ? ["light", "dark", "system"] : ["light", "dark"],
    }),
    [theme, resolvedTheme, setTheme, enableSystem]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}
