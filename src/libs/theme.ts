export type ThemeMode = "light" | "dark";

const storageKey = "easeui-theme";

const canUseDOM = () => typeof window !== "undefined" && typeof document !== "undefined";

export const getInitialTheme = (): ThemeMode => {
  if (!canUseDOM()) return "light";

  try {
    const savedTheme = window.localStorage.getItem(storageKey);
    if (savedTheme === "light" || savedTheme === "dark") return savedTheme;
  } catch {
    // Storage can be unavailable in privacy-restricted browsing contexts.
  }

  return window.matchMedia?.("(prefers-color-scheme: dark)").matches ? "dark" : "light";
};

export const applyTheme = (theme: ThemeMode) => {
  if (canUseDOM()) document.documentElement.dataset.theme = theme;
};

export const persistTheme = (theme: ThemeMode) => {
  if (!canUseDOM()) return;

  try {
    window.localStorage.setItem(storageKey, theme);
  } catch {
    // The UI should remain functional even if persistence is blocked.
  }
};
