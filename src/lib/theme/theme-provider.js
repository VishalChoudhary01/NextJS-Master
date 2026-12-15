"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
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

      themeListeners.forEach((listener) => listener());
    },
    [defaultTheme, storageKey],
  );

  useEffect(() => {
    if (!resolvedTheme) return;

    const root = document.documentElement;
    if (attribute === "class") {
      root.classList.remove("light", "dark");
      root.classList.add(resolvedTheme);
    } else {
      root.setAttribute(attribute, resolvedTheme);
    }

    if (enableColorScheme) {
      root.style.colorScheme = resolvedTheme;
    }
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
    throw new Error("useTheme must be used within a ThemeProvider.");
  }
  return context;
}
