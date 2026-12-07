import { beforeEach, describe, expect, it } from "vitest";
import {
  readStoredTheme,
  readThemeCookie,
  themeCookieAttributes,
  writeThemeCookie,
} from "./theme";
import { resetTheme } from "@/test/helpers";

const KEY = "vite-ui-theme";

beforeEach(resetTheme);

describe("readThemeCookie", () => {
  it("reads light and dark", () => {
    expect(readThemeCookie("a=1; theme=dark; b=2")).toBe("dark");
    expect(readThemeCookie("theme=light")).toBe("light");
  });

  it("ignores missing, unknown and look-alike values", () => {
    expect(readThemeCookie("")).toBeNull();
    expect(readThemeCookie("theme=system")).toBeNull();
    expect(readThemeCookie("theme=<script>")).toBeNull();
    expect(readThemeCookie("mytheme=dark")).toBeNull();
  });
});

describe("readStoredTheme", () => {
  it("prefers the cookie over localStorage", () => {
    localStorage.setItem(KEY, "light");
    document.cookie = "theme=dark; Path=/";
    expect(readStoredTheme(KEY)).toBe("dark");
  });

  it("falls back to localStorage when there is no cookie", () => {
    localStorage.setItem(KEY, "dark");
    expect(readStoredTheme(KEY)).toBe("dark");
  });

  it("returns null with no saved choice, so the system theme is used", () => {
    expect(readStoredTheme(KEY)).toBeNull();
    localStorage.setItem(KEY, "purple");
    expect(readStoredTheme(KEY)).toBeNull();
  });
});

describe("themeCookieAttributes", () => {
  it("shares the cookie across osmansemir.com subdomains over https", () => {
    for (const hostname of [
      "osmansemir.com",
      "www.osmansemir.com",
      "blog.osmansemir.com",
    ]) {
      expect(themeCookieAttributes({ hostname, protocol: "https:" })).toBe(
        "Path=/; SameSite=Lax; Domain=.osmansemir.com; Secure",
      );
    }
  });

  it("drops Domain and Secure for local dev over http", () => {
    for (const hostname of ["localhost", "127.0.0.1", "192.168.1.20"]) {
      expect(themeCookieAttributes({ hostname, protocol: "http:" })).toBe(
        "Path=/; SameSite=Lax",
      );
    }
  });

  it("drops Domain on other hosts such as Vercel previews", () => {
    expect(
      themeCookieAttributes({
        hostname: "site-abc.vercel.app",
        protocol: "https:",
      }),
    ).toBe("Path=/; SameSite=Lax; Secure");
    expect(
      themeCookieAttributes({
        hostname: "notosmansemir.com",
        protocol: "https:",
      }),
    ).toBe("Path=/; SameSite=Lax; Secure");
  });
});

describe("writeThemeCookie", () => {
  it("writes light/dark and deletes the cookie for system", () => {
    writeThemeCookie("dark");
    expect(readThemeCookie()).toBe("dark");
    writeThemeCookie("light");
    expect(readThemeCookie()).toBe("light");
    writeThemeCookie("system");
    expect(readThemeCookie()).toBeNull();
  });
});
