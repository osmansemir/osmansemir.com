import { defineConfig, mergeConfig } from "vitest/config";
import viteConfig from "./vite.config";

export default mergeConfig(
  viteConfig,
  defineConfig({
    test: {
      environment: "jsdom",
      // Run as the live site so the shared-domain cookie rules apply.
      environmentOptions: { jsdom: { url: "https://www.osmansemir.com/" } },
    },
  }),
);
