import { useCallback, useEffect, useMemo, useSyncExternalStore } from "react";
import {
  applyTheme,
  readStoredTheme,
  resolveTheme,
  ThemeProviderContext,
  writeThemeCookie,
  type ResolvedTheme,
  type Theme,
} from "@/lib/theme";

type ThemeProviderProps = {
  children: React.ReactNode;
  defaultTheme?: Theme;
  storageKey?: string;
};

const listeners = new Set<() => void>();
// Fallback for when cookies and localStorage are unavailable, so the toggle
// still works for the current page.
let memoryTheme: Theme | null = null;

function notify() {
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function ThemeProvider({
  children,
  defaultTheme = "system",
  storageKey = "vite-ui-theme",
  ...props
}: ThemeProviderProps) {
  // The server (and hydration) render uses defaultTheme and light; React then
  // switches to the stored theme without a hydration mismatch. The <html>
  // class itself is set by the inline script in index.html before first paint.
  const theme = useSyncExternalStore(
    subscribe,
    () => readStoredTheme(storageKey) || memoryTheme || defaultTheme,
    () => defaultTheme,
  );
  const resolvedTheme = useSyncExternalStore<ResolvedTheme>(
    subscribe,
    () => resolveTheme(theme),
    () => "light",
  );

  // The theme can change outside this tab: on the blog (shared cookie), in
  // another tab, or in the OS settings while following the system. Re-read it
  // when the tab comes back into view and when the system theme changes.
  useEffect(() => {
    const refresh = () => {
      applyTheme(readStoredTheme(storageKey) || memoryTheme || defaultTheme);
      notify();
    };
    const onVisibilityChange = () => {
      if (document.visibilityState === "visible") refresh();
    };
    const media = window.matchMedia?.("(prefers-color-scheme: dark)");
    document.addEventListener("visibilitychange", onVisibilityChange);
    window.addEventListener("focus", refresh);
    media?.addEventListener?.("change", refresh);
    return () => {
      document.removeEventListener("visibilitychange", onVisibilityChange);
      window.removeEventListener("focus", refresh);
      media?.removeEventListener?.("change", refresh);
    };
  }, [storageKey, defaultTheme]);

  const setTheme = useCallback(
    (next: Theme) => {
      memoryTheme = next;
      // The cookie is shared with the blog; localStorage is kept for
      // visitors whose saved choice predates the cookie.
      writeThemeCookie(next);
      try {
        localStorage.setItem(storageKey, next);
      } catch {
        // Storage unavailable (e.g. blocked); the change still applies.
      }
      applyTheme(next);
      notify();
    },
    [storageKey],
  );

  const value = useMemo(
    () => ({ theme, resolvedTheme, setTheme }),
    [theme, resolvedTheme, setTheme],
  );

  return (
    <ThemeProviderContext.Provider {...props} value={value}>
      {children}
    </ThemeProviderContext.Provider>
  );
}
