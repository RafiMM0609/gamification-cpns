export type AppTheme = "light" | "dark";

const THEME_KEY = "cpns.oyen.theme.v1";

export function loadTheme(): AppTheme {
  if (typeof window === "undefined") return "light";
  const saved = window.localStorage.getItem(THEME_KEY);
  return saved === "dark" ? "dark" : "light";
}

export function applyTheme(theme: AppTheme): void {
  if (typeof window === "undefined") return;
  document.documentElement.dataset.theme = theme;
  try {
    window.localStorage.setItem(THEME_KEY, theme);
  } catch {
    // Ignore storage errors
  }
  window.dispatchEvent(new Event("oyen-theme-updated"));
}
