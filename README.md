# Osman Semir — Personal Portfolio

A responsive, accessible personal portfolio for **Osman Semir**, a full-stack developer and data analytics learner based in Dubai.

The site showcases selected web projects, background, technical skills, contact details, and a downloadable resume. It is built with React and Vite, styled with Tailwind CSS, prerendered at build time, and deployed as a static site.

**Live site:** https://www.osmansemir.com/

## Features

- Responsive single-page portfolio with Work, About, and Contact sections
- Featured project presentation with English/Arabic image views
- Mobile navigation with keyboard and focus handling
- Shared light/dark theme with `blog.osmansemir.com`
- System-theme fallback and pre-paint theme application to prevent flashes
- Static HTML prerendering for crawlability and social previews
- SEO metadata, Open Graph tags, sitemap, robots.txt, and structured Person/WebSite data
- Google Analytics integration
- Vitest coverage for theme behavior and prerender-related helpers

## Tech Stack

- **React 19** and **TypeScript**
- **Vite 7**
- **Tailwind CSS 4**
- **Vitest** and **jsdom**
- **React DOM server rendering** for build-time prerendering
- **react-ga4** for analytics

## Project Structure

```text
src/
  components/   Portfolio sections, header, footer, icons, and theme controls
  data/         Central page copy and project definitions
  hooks/        Shared React hooks
  lib/          Theme utilities and shared helpers
  pages/        Home and 404 route rendering
  test/         Theme and prerender test helpers
scripts/
  prerender.mjs  Builds static index.html and 404.html from SSR output
public/
  fonts/        Locally served font files
  projects/     Project screenshots and diagrams
  resume.pdf    Downloadable resume
  sitemap.xml   Search-engine sitemap
  robots.txt    Crawl directives
  og-image.png  Social sharing image
docs/redesign/  Design audit and redesign planning notes
```

## Getting Started

### Prerequisites

- Node.js 20 or newer
- pnpm

### Installation

```bash
git clone https://github.com/osmansemir/osmansemir.com.git
cd osmansemir.com
pnpm install
```

### Development

```bash
pnpm dev
```

Vite serves the site with hot module replacement.

### Production Build

```bash
pnpm build
```

The build performs TypeScript checking, creates the Vite bundle, renders the React app to SSR output, and prerenders:

- `dist/index.html` for the home page
- `dist/404.html` for unknown routes

### Preview

```bash
pnpm preview
```

## Quality Checks

```bash
pnpm test
pnpm lint
pnpm build
```

## Content and Configuration

- Edit general copy and profile links in `src/data/content.ts`.
- Edit project summaries, stacks, links, and images in `src/data/projects.ts`.
- Update page title, SEO metadata, structured data, and the pre-paint theme script in `index.html`.
- Replace static assets in `public/`, including `public/resume.pdf` and `public/og-image.png`.
- Google Analytics uses the measurement ID configured in `src/App.tsx`.

## Theme Synchronization

Theme preference is stored in a `theme` cookie shared across `.osmansemir.com`, with `localStorage` retained for backwards compatibility. The inline pre-paint script in `index.html` resolves the theme in this order:

1. Shared `theme` cookie
2. Existing `vite-ui-theme` localStorage value
3. Operating-system preference

The provider in `src/components/theme-provider.tsx` applies updates across tabs and when the system or blog theme changes.

## Deployment

The repository produces a static `dist/` directory after `pnpm build`. It can be deployed to any static hosting provider. The existing `dist/404.html` output is compatible with providers that support a custom 404 document.

## License

No license has been specified for this project.
