(() => {
  const storageKey = "theme";
  let theme = "system";

  try {
    theme = window.localStorage.getItem(storageKey) || theme;
  } catch {
    // Keep the system preference when storage is unavailable.
  }

  const resolvedTheme =
    theme === "system"
      ? window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light"
      : theme;

  const root = document.documentElement;
  root.classList.remove("light", "dark");
  root.classList.add(resolvedTheme);
  root.style.colorScheme = resolvedTheme;
})();
