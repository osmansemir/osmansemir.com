import { useCallback, useMemo, useSyncExternalStore } from "react";
import {
  applyTheme,
  readStoredTheme,
  ThemeProviderContext,
  type Theme,
} from "@/lib/theme";

type ThemeProviderProps = {
  children: React.ReactNode;
  defaultTheme?: Theme;
  storageKey?: string;
};

const listeners = new Set<() => void>();
// Fallback for when localStorage is unavailable, so the toggle still works.
let memoryTheme: Theme | null = null;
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
  // The server (and hydration) render uses defaultTheme; React then switches
  // to the stored theme without a hydration mismatch. The <html> class itself
  // is set by the inline script in index.html before first paint.
  const theme = useSyncExternalStore(
    subscribe,
    () => readStoredTheme(storageKey) || memoryTheme || defaultTheme,
    () => defaultTheme,
  );

  const setTheme = useCallback(
    (next: Theme) => {
      memoryTheme = next;
      try {
        localStorage.setItem(storageKey, next);
      } catch {
        // Storage unavailable (e.g. blocked); the change still applies.
      }
      applyTheme(next);
      listeners.forEach((listener) => listener());
    },
    [storageKey],
  );

  const value = useMemo(() => ({ theme, setTheme }), [theme, setTheme]);

  return (
    <ThemeProviderContext.Provider {...props} value={value}>
      {children}
    </ThemeProviderContext.Provider>
  );
}
