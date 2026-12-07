import { beforeEach, describe, expect, it } from "vitest";
import indexHtml from "../../index.html?raw";
import { mockSystemTheme, resetTheme } from "./helpers";

// The real inline script from index.html, run the way the browser runs it:
// in <head>, before the app bundle loads.
const head = indexHtml.slice(0, indexHtml.indexOf("</head>"));
const scripts = [...head.matchAll(/<script>([\s\S]*?)<\/script>/g)];
const prePaint = scripts.find((m) => m[1].includes("vite-ui-theme"))?.[1] ?? "";

function setUpHead() {
  document.head.innerHTML = `
    <meta name="theme-color" content="#f6f7f5" media="(prefers-color-scheme: light)">
    <meta name="theme-color" content="#101213" media="(prefers-color-scheme: dark)">`;
}

function runPrePaint() {
  new Function(prePaint)();
}

function themeColors() {
  return [...document.querySelectorAll('meta[name="theme-color"]')].map((m) =>
    m.getAttribute("content"),
  );
}

beforeEach(() => {
  resetTheme();
  setUpHead();
});

describe("pre-paint theme script", () => {
  it("runs in <head>, before the app bundle and any stylesheet", () => {
    expect(prePaint).not.toBe("");
    const scriptAt = indexHtml.indexOf(prePaint);
    expect(scriptAt).toBeLessThan(indexHtml.indexOf("</head>"));
    expect(scriptAt).toBeLessThan(indexHtml.indexOf("/src/main.tsx"));
    expect(head).not.toMatch(/<link[^>]+rel="stylesheet"/);
  });

  it("lets the cookie win over localStorage", () => {
    localStorage.setItem("vite-ui-theme", "light");
    document.cookie = "theme=dark; Path=/";
    runPrePaint();
    expect(document.documentElement.className).toBe("dark");
  });

  it("falls back to localStorage when there is no cookie", () => {
    localStorage.setItem("vite-ui-theme", "dark");
    runPrePaint();
    expect(document.documentElement.className).toBe("dark");
  });

  it("ignores an invalid cookie value", () => {
    document.cookie = "theme=purple; Path=/";
    localStorage.setItem("vite-ui-theme", "dark");
    runPrePaint();
    expect(document.documentElement.className).toBe("dark");
  });

  it("follows the system theme when nothing is saved", () => {
    mockSystemTheme("dark");
    runPrePaint();
    expect(document.documentElement.className).toBe("dark");
    expect(themeColors()).toEqual(["#f6f7f5", "#101213"]);

    document.documentElement.className = "";
    mockSystemTheme("light");
    runPrePaint();
    expect(document.documentElement.className).toBe("light");
  });

  it("points theme-color at the chosen theme, not the system one", () => {
    mockSystemTheme("light");
    document.cookie = "theme=dark; Path=/";
    runPrePaint();
    expect(themeColors()).toEqual(["#101213", "#101213"]);
  });
});
