# Redesign changelog

Branch `redesign`, December 2026. Plan: `DESIGN_PLAN.md`; copy: `COPY.md`; measurements: `AUDIT.md`.

## What changed

**Positioning and copy**
- New headline, *"I build websites and data tools for businesses in Dubai."*, plus a supporting line covering freelance and full-time roles and the biology → research → teaching → code → data path.
- About cut to two plain sentences. Contact makes email the main action and drops the sales/spam line.
- All copy lives in `src/data/content.ts`; projects in the typed `src/data/projects.ts`.

**Design**
- One accent (deep teal) used only for things you can act on. All other colours removed.
- Paytone One + Outfit kept, now self-hosted and preloaded.
- Static header and footer replace the floating dock, so nothing covers content.
- Featured project, **Al Hamdan Nour**, with an **English ⇄ العربية** toggle showing the real Arabic right-to-left site. Other projects as plain rows.
- Skills marquee replaced by grouped plain-text tools in About.
- The email address is the contact link.

**Content fixes**
- Typos fixed; project videos replaced by real WebP screenshots; the Blog API card has its own diagram instead of Mindvale's video.
- New project: Al Hamdan Nour.
- Meta description, canonical, Open Graph and Twitter tags; new OG image; robots.txt and sitemap.xml; build-time prerender.

**Engineering**
- Removed: Mux player, react-router-dom, motion, Radix tooltip and slot, class-variance-authority, lucide-react, tw-animate-css, @tailwindcss/typography, the shadcn config.
- Added: no dependencies.

## Before → after

| | Before (live) | After (local preview) |
|---|---|---|
| Lighthouse Performance | 61 | 100 |
| Accessibility | 83 | 100 |
| Best Practices | 96 | 96 |
| SEO | 91 | 100 |
| LCP | 4.3 s | 0.8 s |
| Page weight | 10.5 MB | 517 KiB |
| Main JS (gzip) | 153 kB | 89 kB |

Screenshots: `before/` and `after/` at 375, 768 and 1440 px, light and dark.

## Open `{{OSMAN:…}}` items

1. **Data projects** (incl. the Bradley-Terry rankings): the reserved centrepiece slot and the "data tools" claim need them.
2. **Mindvale demo backend is down** (`mindvale-api.onrender.com`). Links and note left as they are until it's fixed.
3. **`alhamdannour-web` repo is private**, so the card has no "View source" link.
4. **Confirm the Taj Alras "challenge" line** (Supabase catalogue inferred from the stack).
5. **Resume PDF**: kept as is for now.
6. **`package-lock.json`** is untracked; the repo uses pnpm (`pnpm-lock.yaml`). Probably delete it.
