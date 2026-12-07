import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { readThemeCookie } from "@/lib/theme";
import { mockSystemTheme, resetTheme } from "@/test/helpers";

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

let container: HTMLDivElement;
let root: Root;
// Fresh modules per test: the provider keeps an in-memory fallback theme.
let ModeToggle: typeof import("./mode-toggle").ModeToggle;
let ThemeProvider: typeof import("./theme-provider").ThemeProvider;

function render() {
  act(() => {
    root.render(
      <ThemeProvider defaultTheme="system" storageKey="vite-ui-theme">
        <ModeToggle />
      </ThemeProvider>,
    );
  });
  return container.querySelector("button")!;
}

beforeEach(async () => {
  vi.resetModules();
  ({ ModeToggle } = await import("./mode-toggle"));
  ({ ThemeProvider } = await import("./theme-provider"));
  resetTheme();
  document.head.innerHTML = `
    <meta name="theme-color" content="#f6f7f5" media="(prefers-color-scheme: light)">
    <meta name="theme-color" content="#101213" media="(prefers-color-scheme: dark)">`;
  container = document.createElement("div");
  document.body.append(container);
  root = createRoot(container);
});

afterEach(() => {
  act(() => root.unmount());
  container.remove();
});

describe("ModeToggle", () => {
  it("writes the shared cookie and localStorage", () => {
    const button = render();
    act(() => button.click());

    expect(readThemeCookie()).toBe("dark");
    expect(localStorage.getItem("vite-ui-theme")).toBe("dark");
    expect(document.documentElement.className).toBe("dark");
    expect(
      document
        .querySelector('meta[name="theme-color"]')
        ?.getAttribute("content"),
    ).toBe("#101213");

    act(() => button.click());
    expect(readThemeCookie()).toBe("light");
    expect(localStorage.getItem("vite-ui-theme")).toBe("light");
    expect(document.documentElement.className).toBe("light");
  });

  it("starts from the cookie set by the other site", () => {
    localStorage.setItem("vite-ui-theme", "light");
    document.cookie = "theme=dark; Path=/";
    const button = render();
    expect(button.getAttribute("aria-label")).toBe("Switch to light theme");
  });

  it("shows the system theme when nothing is saved", () => {
    mockSystemTheme("dark");
    const button = render();
    expect(button.getAttribute("aria-label")).toBe("Switch to light theme");
    act(() => button.click());
    expect(readThemeCookie()).toBe("light");
  });

  it("picks up a change made on the blog when the tab regains focus", () => {
    const button = render();
    expect(button.getAttribute("aria-label")).toBe("Switch to dark theme");
    document.cookie = "theme=dark; Path=/; Domain=.osmansemir.com";
    act(() => {
      window.dispatchEvent(new Event("focus"));
    });
    expect(button.getAttribute("aria-label")).toBe("Switch to light theme");
    expect(document.documentElement.className).toBe("dark");
  });
});
