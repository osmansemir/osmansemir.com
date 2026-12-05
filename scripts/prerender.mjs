// Post-build step: renders the app to static HTML so crawlers and link
// previews see real content. Writes dist/index.html (home) and dist/404.html
// (Vercel serves the latter, with a 404 status, for unknown paths).
import { readFile, rm, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const dist = `${root}dist`;
const ssrDir = `${root}dist-ssr`;

const { render } = await import(`${ssrDir}/entry-server.js`);
const template = await readFile(`${dist}/index.html`, "utf8");

const PLACEHOLDER = "<!--app-html-->";
if (!template.includes(PLACEHOLDER)) {
  throw new Error(`prerender: ${PLACEHOLDER} not found in dist/index.html`);
}

function page(pathname) {
  return template.replace(PLACEHOLDER, () => render(pathname));
}

await writeFile(`${dist}/index.html`, page("/"));

// The 404 page shares the template but must not claim to be the home page.
const notFound = page("/404")
  .replace(/<title>.*?<\/title>/, "<title>Page not found – Osman Semir</title>")
  .replace(/\s*<link rel="canonical"[^>]*>/, "")
  .replace(/\s*<meta property="og:url"[^>]*>/, "")
  .replace(
    "</title>",
    '</title>\n    <meta name="robots" content="noindex" />',
  );
await writeFile(`${dist}/404.html`, notFound);

await rm(ssrDir, { recursive: true, force: true });
console.log("prerender: wrote dist/index.html and dist/404.html");
