"use client";

import {
  createContext,
  useCallback,
  useContext,
  useLayoutEffect,
  useMemo,
  useSyncExternalStore,
} from "react";

const ThemeContext = createContext(null);
const themeListeners = new Set();
const themeOverrides = new Map();
const systemColorQuery = "(prefers-color-scheme: dark)";

function readTheme(storageKey, defaultTheme) {
  if (typeof window === "undefined") return undefined;
  if (themeOverrides.has(storageKey)) return themeOverrides.get(storageKey);

  try {
    return window.localStorage.getItem(storageKey) || defaultTheme;
  } catch (error) {
    console.error("Unable to read the saved theme preference.", error);
    return defaultTheme;
  }
}

function subscribeTheme(storageKey, callback) {
  themeListeners.add(callback);

  const handleStorage = (event) => {
    if (event.key !== storageKey && event.key !== null) return;
    themeOverrides.delete(storageKey);
    callback();
  };

  window.addEventListener("storage", handleStorage);
  return () => {
    themeListeners.delete(callback);
    window.removeEventListener("storage", handleStorage);
  };
}

function getSystemTheme() {
  if (typeof window === "undefined") return undefined;
  return window.matchMedia(systemColorQuery).matches ? "dark" : "light";
}

function subscribeSystemTheme(callback) {
  const media = window.matchMedia(systemColorQuery);
  if (media.addEventListener) {
    media.addEventListener("change", callback);
    return () => media.removeEventListener("change", callback);
  }

  media.addListener(callback);
  return () => media.removeListener(callback);
}

function applyResolvedTheme(theme, attribute, enableColorScheme) {
  if (!theme || typeof document === "undefined") return;

  const root = document.documentElement;

  if (attribute === "class") {
    root.classList.toggle("light", theme === "light");
    root.classList.toggle("dark", theme === "dark");

    if (theme !== "light" && theme !== "dark") {
      root.classList.add(theme);
    }
  } else {
    root.setAttribute(attribute, theme);
  }

  if (enableColorScheme) {
    root.style.colorScheme = theme === "dark" ? "dark" : "light";
  }
}

export function ThemeProvider({
  children,
  attribute = "class",
  defaultTheme = "system",
  enableSystem = true,
  enableColorScheme = true,
  storageKey = "theme",
}) {
  const getTheme = useCallback(
    () => readTheme(storageKey, defaultTheme),
    [defaultTheme, storageKey],
  );
  const theme = useSyncExternalStore(
    useCallback((callback) => subscribeTheme(storageKey, callback), [storageKey]),
    getTheme,
    () => undefined,
  );
  const systemTheme = useSyncExternalStore(
    subscribeSystemTheme,
    getSystemTheme,
    () => undefined,
  );
  const resolvedTheme =
    theme === "system" && enableSystem ? systemTheme : theme;

  const setTheme = useCallback(
    (nextTheme) => {
      const currentTheme = readTheme(storageKey, defaultTheme) || defaultTheme;
      const value =
        typeof nextTheme === "function" ? nextTheme(currentTheme) : nextTheme;

      if (typeof value !== "string" || !value) {
        throw new TypeError("Theme must be a non-empty string.");
      }

      themeOverrides.set(storageKey, value);

      try {
        window.localStorage.setItem(storageKey, value);
      } catch (error) {
        console.error("Unable to save the theme preference.", error);
      }

      // Apply the palette in the same task as the request. The View Transition
      // API captures the previous frame, then snapshots this synchronous update.
      const nextResolvedTheme = value === "system" ? getSystemTheme() : value;
      applyResolvedTheme(nextResolvedTheme, attribute, enableColorScheme);

      // Notify React only after the root theme and native control colors agree.
      themeListeners.forEach((listener) => listener());
    },
    [attribute, defaultTheme, enableColorScheme, storageKey],
  );

  // Reconcile system preference and cross-tab storage changes before paint.
  // Theme-toggle writes are already applied synchronously by setTheme above.
  useLayoutEffect(() => {
    applyResolvedTheme(resolvedTheme, attribute, enableColorScheme);
  }, [attribute, enableColorScheme, resolvedTheme]);

  const contextValue = useMemo(
    () => ({
      theme,
      setTheme,
      resolvedTheme,
      systemTheme,
      themes: enableSystem ? ["light", "dark", "system"] : ["light", "dark"],
    }),
    [enableSystem, resolvedTheme, setTheme, systemTheme, theme],
  );

  return (
    <ThemeContext.Provider value={contextValue}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within ThemeProvider.");
  }
  return context;
}
