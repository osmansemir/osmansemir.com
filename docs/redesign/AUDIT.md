# Baseline audit — osmansemir.com

Date: 2026-12-05 · Branch: `redesign`

**Baseline** means the live site (https://www.osmansemir.com, served by Vercel behind Cloudflare), which matches the last commit on `main` (`255c1cf`).
The branch was created with a batch of **uncommitted work** carried over from `main`: meta tags, prerendering, a11y labels and a few typo fixes. Where that work already fixes an issue, the "WIP" column says so. It gets reviewed and committed in Phase 2.

## Codebase map

| Area | Where |
|---|---|
| Entry / hydration | `src/main.tsx` (hydrates prerendered HTML in prod), `src/entry-server.tsx` + `scripts/prerender.mjs` (WIP: build-time prerender to `dist/index.html` and `dist/404.html`) |
| Routing | `src/App.tsx`: no router in WIP; `/` → `Home`, everything else → `NotFound`. `react-router-dom` is still in `package.json` but unused |
| Page | `src/pages/Home.tsx`: ModeToggle, Hero, About, Skills, Projects, Contact, MyDock |
| Hero | `src/components/Hero.tsx` |
| About | `src/components/About.tsx` (copy hard-coded in JSX) |
| Skills | `src/components/Skills.tsx` + `src/components/ui/Marquee.tsx`; data in `src/data/skillsData.tsx` (3 arrays, inline SVG icons, per-skill brand colors) |
| Projects | `src/components/Projects.tsx`, `ProjectCard.tsx`, `Video-player.tsx` (Mux); data in `src/data/projectsData.tsx`, type in `src/types/index.ts` |
| Contact | `src/components/Contact.tsx` (mailto + resume download, GA event) |
| Nav | `src/components/Mydock.tsx` + `ui/dock.tsx` (motion magnification), `ui/tooltip.tsx` (Radix) |
| Section labels | `src/components/SectionTitle.tsx` (yellow pill wrapping the `<h2>`) |
| Theme | `src/index.css`: Tailwind v4 `@theme inline` + `:root` / `.dark` CSS variables (oklch). Provider: `components/theme-provider.tsx`, `lib/theme.ts`, `hooks/use-theme.ts`. Toggle: `components/mode-toggle.tsx`. Pre-paint theme script in `index.html` |
| Fonts | Google Fonts `@import` at the top of `index.css` (Outfit + Paytone One, one weight each, `display=swap`), which is render-blocking and loads from a third-party origin |
| Unused | `src/components/Button3d.tsx` (not imported anywhere) |
| Analytics | `react-ga4` (GA4 `G-H5F1B6HNVS`) initialised in `App.tsx`, plus the Cloudflare beacon |

Accent tokens defined: `primary` (teal), `bluish`, `reddish`, `yellowish`, `orangy`, `purply`, `creamy`, used across 10 files.

## Lighthouse (mobile, simulated throttling, median of 3)

| | Live baseline | Local WIP build* |
|---|---|---|
| Performance | **61** (56/61/64) | 96 |
| Accessibility | **83** | 92 |
| Best Practices | **96** | 96 |
| SEO | **91** | 100 |
| LCP | 4.3 s | 2.1 s |
| TBT | 520 ms | 70 ms |
| CLS | 0.001 | — |
| Page weight | **10.5 MB** | 476 KiB |

\*The WIP build was served by `vite preview` on localhost: no CDN and no real network, and Lighthouse's simulated throttling only partly makes up for that. Use it to see which way things are heading, not as a comparable score. Lighthouse 12 + Chromium, run from the developer machine.

**Failing audits, live baseline**
- `button-name`, `link-name`: the four dock links have no accessible name, and they are wrapped in unnamed `<button>` tooltip triggers. *(WIP fixes: `aria-label`s and `asChild`.)*
- `color-contrast`: white on teal `#13ab93` project buttons is **2.88:1**; the `text-bluish` email link on `#f7f7f7` is **2.23:1**. *(Still failing in WIP.)*
- `link-in-text-block`: the email link in the contact paragraph is told apart by color only. *(Still failing in WIP.)*
- `meta-description`: missing. *(WIP fixes.)*
- `errors-in-console`: 8× `net::ERR_CONNECTION_REFUSED`. Source not confirmed; possibly an analytics or Mux telemetry endpoint blocked on the test machine. Re-check in Phase 6.

## Known issues: confirmed?

| Issue | Status | Notes |
|---|---|---|
| Typos "realiable", "appealling", "Teck Stack" | ✅ Confirmed on live | WIP fixes all three |
| Blog Platform API card reuses the Mindvale media | ✅ Confirmed | Cards use **Mux videos**, not screenshots. The API card has the same `playbackId` as Mindvale (`src/data/projectsData.tsx`) |
| Taj Alras media shows an unfinished page (black circle) | ✅ Confirmed in the old video | The live site is fine: the black disc is a WebGL globe that only renders with a GPU (headless browsers and some screen recorders show the black backing). New still captured in a GPU-backed browser |
| Skills marquee repeats items 4× in the DOM, never stops | ✅ Confirmed | `repeat = 4` in `Marquee.tsx`. Live: SR reads each list 4×, no reduced-motion handling. WIP adds `aria-hidden` to copies and pauses under `prefers-reduced-motion`; the motion itself remains |
| Floating dock covers content while scrolling | ✅ Confirmed | `sticky bottom-3`. See `before/1440-light.png`: the dock sits over the skills rows mid-scroll |
| Last section has no bottom padding to clear the dock | ⚠️ Not reproduced | At full scroll the contact section clears the dock (`mb-20` on Contact + `mb-7` on dock); see `before/*-bottom.png`. The real problem is the mid-scroll overlap above |
| No meta description / OG / Twitter tags | ✅ Confirmed on live | WIP adds all of them plus canonical, theme-color, `og-image.png` |
| Too many competing accents | ✅ Confirmed | Yellow pills, teal dock and buttons, blue resume button and link, red video shadow, cream cards, plus 6 brand colors in the marquee |

## Additional findings (not in the plan)

1. **Page weight: 10.5 MB, almost all Mux video.** Three autoplaying HLS videos stream several ~600–770 kB chunks each on first load. This is the main cause of the poor live Performance score. WIP lazy-loads the player and defers it until near the viewport, but the videos still stream once they are visible. The redesign should use still WebP images and offer video on demand at most.
2. **Heading structure:** section headings are `<h2>` inside yellow pills ("About me", "Projects"), while the big visible headings ("Check out my latest work", "Get In Touch") are not headings in WIP (`<p>`). The visual and semantic hierarchy disagree.
3. **Fonts** come from `fonts.googleapis.com` via CSS `@import`, which delays font discovery. Self-hosting the two fonts would also drop a third-party origin.
4. **Unused code and dependencies:** `react-router-dom` (no longer imported in WIP) and `Button3d.tsx`.
5. **Both `pnpm-lock.yaml` (tracked) and `package-lock.json` (untracked) exist.** Pick one package manager.
6. **Card text contrast:** project descriptions use `text-secondary/70` on cream. They pass Lighthouse here, but are worth re-checking in dark mode, where cards stay cream.

## Screenshots

`docs/redesign/before/{375,768,1440}-{light,dark}.png` are full-page captures of the live site. The `*-bottom.png` files are viewport captures at maximum scroll (dock position).

## After Phase 2 (quick fixes)

Lighthouse mobile, `vite preview` on localhost, median of 3. Same caveat as the WIP column above.

| | Live baseline | After Phase 2 (local) |
|---|---|---|
| Performance | 61 | 96 |
| Accessibility | 83 | **100** |
| Best Practices | 96 | 96 |
| SEO | 91 | **100** |
| LCP | 4.3 s | 2.1 s |
| TBT | 520 ms | 80 ms |
| Page weight | 10.5 MB | 502 KiB |

Best Practices stays at 96 only because the Google Analytics `collect` request is refused on the test machine's network (`errors-in-console`). This is environmental, not a site bug.

Screenshots: `docs/redesign/phase2/`.

### Found during Phase 2
- **The Mindvale demo backend is down.** `https://mindvale-api.onrender.com/api/articles` didn't respond within 100 s on 2026-12-05. The live demo stays on "Loading articles…" indefinitely, and the card's note ("first load can take up to a minute") is currently wrong. The card image was taken from the existing Mux recording instead.
- The floating dock still covers content **mid-scroll** (e.g. `phase2/375-dark.png`). The final section clears it. Left for Phase 5, where the dock is to be replaced.
