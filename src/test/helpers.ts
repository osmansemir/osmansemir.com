/** Removes the theme cookie in every scope the site may have written it. */
export function clearThemeCookie() {
  document.cookie = "theme=; Max-Age=0; Path=/";
  document.cookie = "theme=; Max-Age=0; Path=/; Domain=.osmansemir.com";
}

/** Stubs matchMedia so prefers-color-scheme reports the given theme. */
export function mockSystemTheme(theme: "light" | "dark") {
  window.matchMedia = ((query: string) => ({
    matches: query === "(prefers-color-scheme: dark)" && theme === "dark",
    media: query,
    onchange: null,
    addEventListener: () => {},
    removeEventListener: () => {},
    addListener: () => {},
    removeListener: () => {},
    dispatchEvent: () => false,
  })) as typeof window.matchMedia;
}

export function resetTheme() {
  clearThemeCookie();
  localStorage.clear();
  document.documentElement.className = "";
  mockSystemTheme("light");
}
