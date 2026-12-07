import { createContext } from "react";

export type Theme = "dark" | "light" | "system";
export type ResolvedTheme = "dark" | "light";

export type ThemeProviderState = {
  /** The visitor's preference; "system" when they haven't picked one. */
  theme: Theme;
  /** What is actually shown: the preference, with "system" resolved. */
  resolvedTheme: ResolvedTheme;
  setTheme: (theme: Theme) => void;
};

export const ThemeProviderContext = createContext<ThemeProviderState>({
  theme: "system",
  resolvedTheme: "light",
  setTheme: () => null,
});

/**
 * The theme cookie is shared with blog.osmansemir.com, so both sites show the
 * same theme. Keep the name, values and domain in sync with the blog and with
 * the inline pre-paint script in index.html.
 */
export const THEME_COOKIE = "theme";
export const THEME_COOKIE_DOMAIN = "osmansemir.com";
const ONE_YEAR_SECONDS = 60 * 60 * 24 * 365;

/** Browser UI colors; they match --bg in index.css and the metas in index.html. */
export const THEME_COLORS: Record<ResolvedTheme, string> = {
  light: "#f6f7f5",
  dark: "#101213",
};

export function isResolvedTheme(value: unknown): value is ResolvedTheme {
  return value === "light" || value === "dark";
}

function isTheme(value: unknown): value is Theme {
  return isResolvedTheme(value) || value === "system";
}

/** Reads the shared cookie. Anything other than light or dark is ignored. */
export function readThemeCookie(
  cookie: string = document.cookie,
): ResolvedTheme | null {
  for (const part of cookie.split(";")) {
    const [name, ...rest] = part.trim().split("=");
    if (name === THEME_COOKIE) {
      const value = rest.join("=");
      return isResolvedTheme(value) ? value : null;
    }
  }
  return null;
}

/**
 * Cookie attributes for the current page. On osmansemir.com and its
 * subdomains the cookie is scoped to the parent domain so the blog can read
 * it. Elsewhere (localhost, LAN IPs, Vercel previews) Domain is left out so
 * the browser doesn't reject it, and Secure is only added over https.
 */
export function themeCookieAttributes(
  location: Pick<Location, "hostname" | "protocol"> = window.location,
): string {
  const host = location.hostname;
  const onSiteDomain =
    host === THEME_COOKIE_DOMAIN || host.endsWith(`.${THEME_COOKIE_DOMAIN}`);
  const attributes = ["Path=/", "SameSite=Lax"];
  if (onSiteDomain) attributes.push(`Domain=.${THEME_COOKIE_DOMAIN}`);
  if (location.protocol === "https:") attributes.push("Secure");
  return attributes.join("; ");
}

/** Saves a light/dark choice; "system" deletes the cookie instead. */
export function writeThemeCookie(theme: Theme) {
  const attributes = themeCookieAttributes();
  document.cookie = isResolvedTheme(theme)
    ? `${THEME_COOKIE}=${theme}; Max-Age=${ONE_YEAR_SECONDS}; ${attributes}`
    : `${THEME_COOKIE}=; Max-Age=0; ${attributes}`;
}

/**
 * The saved preference: the shared cookie first, then this site's older
 * localStorage value. null means no choice was made (follow the system).
 */
export function readStoredTheme(storageKey: string): Theme | null {
  const fromCookie = readThemeCookie();
  if (fromCookie) return fromCookie;
  try {
    const stored = localStorage.getItem(storageKey);
    return isTheme(stored) ? stored : null;
  } catch {
    return null;
  }
}

export function systemTheme(): ResolvedTheme {
  return window.matchMedia?.("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

export function resolveTheme(theme: Theme): ResolvedTheme {
  return theme === "system" ? systemTheme() : theme;
}

/**
 * Points the theme-color metas at the chosen theme. With no choice they go
 * back to following the system through their media queries.
 */
export function syncThemeColor(theme: Theme) {
  document
    .querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]')
    .forEach((meta) => {
      const forDark = (meta.getAttribute("media") ?? "").includes("dark");
      const color =
        theme === "system"
          ? THEME_COLORS[forDark ? "dark" : "light"]
          : THEME_COLORS[theme];
      meta.setAttribute("content", color);
    });
}

/**
 * Puts the resolved theme class on <html> and updates theme-color. The inline
 * script in index.html does the same before first paint, so prerendered pages
 * don't flash.
 */
export function applyTheme(theme: Theme) {
  const root = window.document.documentElement;
  root.classList.remove("light", "dark");
  root.classList.add(resolveTheme(theme));
  syncThemeColor(theme);
}
