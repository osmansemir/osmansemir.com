# Design plan: osmansemir.com redesign

Status: **draft for Osman's approval** · 2026-12-05
Inputs: `AUDIT.md`, `COPY.md` (approved), the redesign brief.

## The brief in one line

A Dubai business owner or a recruiter should know within five seconds what Osman builds, see real work that proves it, and find the email without looking for it.

What makes the site *his* rather than a template:
- **Dubai, bilingual.** Two of his four projects are for Dubai trading companies, and one is in both English and Arabic. That is exactly what a local small business needs and what most developer portfolios can't show.
- **A path, not a stack.** Biology → research → teaching → code → data. He comes at problems like someone who has run experiments and explained results to a class.
- **Words do the work.** The approved copy is short and concrete, so the design should let it speak at size rather than decorate around it.

---

## 1. Palette

One accent: a **deep lab teal**, kept from the current brand (the dock, buttons and OG image) but pulled darker and less minty. It is used **only** for things you can act on (links, buttons, focus) and for the centrepiece toggle. Everything else is ink on a neutral background.

| Token | Light | Dark | Use |
|---|---|---|---|
| `bg` | `#F6F7F5` (cool off-white) | `#101213` | Page |
| `surface` | `#FFFFFF` | `#191C1E` | Project images' frame, the featured block |
| `ink` | `#141617` | `#ECEEEB` | Headings, body |
| `muted` | `#565C61` | `#A3A9AD` | Secondary text, stack lists, captions |
| `line` | `#DADDD8` | `#2B3033` | Dividers, image borders (decorative only) |
| `accent` | `#00715C` | `#4CCDB0` | Links, buttons, focus ring, centrepiece toggle |
| `on-accent` | `#FFFFFF` | `#0B1A16` | Text on accent buttons |

Measured contrast (WCAG): ink/bg 16.9 · 16.1; muted/bg 6.3 · 7.9; accent/bg **5.6** · 9.5; text on accent buttons 6.0 · 9.1. All pass AA, and every text pairing except the light accent passes AAA.

**Removed:** `yellowish`, `bluish`, `reddish`, `orangy`, `purply`, `creamy`, the yellow pills, the red image shadow, cream cards and all brand colours from the skills marquee.

## 2. Type

**Keep Paytone One + Outfit.** Paytone One is the most recognisable thing on the current site and is already on the OG image. It's chunky and friendly, and it doesn't look like the usual developer grotesk. Outfit is a quiet geometric sans that sits under it without competing.

Changes:
- **Self-host both** as WOFF2 (Latin subset), preload Paytone One, `font-display: swap`. This removes the render-blocking Google Fonts `@import` and a third-party origin.
- **Weights actually used:** Paytone One 400 (its only weight); Outfit 400 and 600. Nothing else.
- Paytone One is used **only** for the hero headline, section headings and the contact heading. Never for body text, buttons or labels.

**Scale:** 1.25 (major third), 18px base.

| Step | Size | Use |
|---|---|---|
| −1 | 14.4px | Captions, stack lists, footer |
| 0 | 18px | Body (line-height 1.6) |
| 1 | 22.5px | Hero supporting line, project titles |
| 2 | 28px | Section headings (mobile) |
| 3 | 35px | Section headings (desktop), featured title |
| 4 | 44px | Hero headline (mobile), contact heading |
| 6 | clamp(44px, 6.5vw, 72px) | Hero headline (desktop) |

**Line length:** body text max **65ch** (under 75). The hero headline is limited to about 18ch so it breaks into 2–3 lines on desktop, using `text-wrap: balance`.

## 3. Layout

One column, **left-aligned** throughout (the current site centres everything). The container is max 1120px wide with a 24px gutter on mobile. Text blocks stay within 65ch; images can use the full container width.

### Desktop (1440)

```
┌──────────────────────────────────────────────────────────────────────┐
│ Osman Semir                    Work  About  Contact   GH  in   ◐      │  header (static, not sticky)
├──────────────────────────────────────────────────────────────────────┤
│                                                                      │
│  I build websites and                                                │  Paytone, ~72px
│  data tools for businesses                                           │
│  in Dubai.                                                           │
│                                                                      │
│  Full-stack developer, now adding data analytics. I came to code     │  22.5px, muted, ≤65ch
│  from applied biology, research and teaching. Open to freelance      │
│  projects and full-time roles.                                       │
│                                                                      │
│  [ Email me ]   See my work ↓                                        │  one accent button + text link
│                                                                      │
├──────────────────────────────────────────────────────────────────────┤
│  Work                                                                │
│                                                                      │
│  ┌──────────────────────────────────────┐  Al Hamdan Nour            │  FEATURED: image 7/12 cols,
│  │                                      │  Product catalogue for a   │  text 5/12
│  │   screenshot (EN ⇄ AR)               │  Dubai trading company…    │
│  │                                      │                            │
│  │                                      │  English and right-to-left │
│  └──────────────────────────────────────┘  Arabic from one codebase… │
│   ( English | العربية )  ← centrepiece     Next.js · TypeScript ·     │
│                                            Tailwind · Cloudflare     │
│                                            View live site ↗          │
│                                                                      │
│  ─────────────────────────────────────────────────────────────────   │
│  ┌──────────────┐  Taj Alras                                         │  SECONDARY: rows, not cards.
│  │  img 4/12    │  summary · challenge (muted)                       │  small image left, text right,
│  └──────────────┘  stack · View live site ↗ · View source ↗          │  divided by a hairline
│  ─────────────────────────────────────────────────────────────────   │
│  ┌──────────────┐  Mindvale            …                             │
│  └──────────────┘                                                    │
│  ─────────────────────────────────────────────────────────────────   │
│  ┌──────────────┐  Mindvale API        …                             │
│  └──────────────┘                                                    │
│                                                                      │
│  [reserved: Data — ranking chart slot, added when data arrives]      │
├──────────────────────────────────────────────────────────────────────┤
│  About                                                               │
│  I studied applied biology…          Frontend   React, Next.js,      │  About text 7/12,
│  Today I build full-stack web…                  TypeScript, Tailwind │  tools grouped 5/12
│                                      Backend    Node.js, Express,    │  (plain text lists,
│                                                 PostgreSQL, Supabase,│   no logos, no pills)
│                                                 MongoDB              │
│                                      Data       SQL, Power BI        │
│                                                 (PL-300 in progress) │
├──────────────────────────────────────────────────────────────────────┤
│  Have a project or a role in mind?                                   │  Paytone 44px
│  Tell me about it. Email is the quickest way to reach me.            │
│                                                                      │
│  hello@osmansemir.com                                                │  the address IS the button:
│                                                                      │  ~44px, accent, underline
│  Download resume (PDF)                                               │  secondary text link
├──────────────────────────────────────────────────────────────────────┤
│  © 2026 Osman Semir · Dubai          GitHub  LinkedIn                │  footer
└──────────────────────────────────────────────────────────────────────┘
```

### Mobile (375)

```
┌─────────────────────────┐
│ Osman Semir   GH in  ◐  │  section links hidden;
├─────────────────────────┤  "See my work" in hero
│ I build                 │
│ websites and            │  44px Paytone
│ data tools for          │
│ businesses in           │
│ Dubai.                  │
│                         │
│ Full-stack developer,   │
│ now adding data…        │
│                         │
│ [  Email me  ]          │  full-width button
│ See my work ↓           │
├─────────────────────────┤
│ Work                    │
│ ┌─────────────────────┐ │
│ │ featured image      │ │
│ └─────────────────────┘ │
│ ( English | العربية )   │
│ Al Hamdan Nour          │
│ summary / challenge     │
│ stack · View live site  │
│ ─────────────────────── │
│ ┌─────────────────────┐ │  secondary rows stack:
│ │ img                 │ │  image above, text below,
│ └─────────────────────┘ │  smaller title than featured
│ Taj Alras  …            │
│ ─────────────────────── │
│ …                       │
├─────────────────────────┤
│ About (text)            │
│ Frontend  …             │  tool groups follow text
│ Backend   …             │
│ Data      …             │
├─────────────────────────┤
│ Have a project or a     │
│ role in mind?           │
│ hello@osmansemir.com    │  wraps safely; 28px
│ Download resume (PDF)   │
├─────────────────────────┤
│ footer                  │
└─────────────────────────┘
```

**Navigation:** the floating dock is replaced by a plain, **static** header (name, section links, GitHub, LinkedIn, theme toggle) and a footer. It is not sticky, so it can never cover content. The page is short enough that "Email me" in the hero and the contact section at the end are both one gesture away.

## 4. The one memorable thing

**Recommended in the brief:** an interactive Bradley-Terry ranking chart. **Blocked:** Osman will add data work later. The layout reserves a slot for it directly after the projects, and it replaces the interim centrepiece as the site's memorable element once the data exists.

**Interim centrepiece: "English ⇄ العربية" on the featured project.**
The Al Hamdan Nour screenshot has a two-option toggle under it. Switching it swaps the image to the Arabic homepage, a true right-to-left layout, not a translated copy of the English one. The caption beside the toggle says what you're seeing: *"Same site, same code: Arabic pages flip to right-to-left."*

Why this, for this person:
- It is **evidence, not decoration.** For a Dubai business, a bilingual site is a real requirement, and this shows he has shipped one.
- It is **honest.** Both images are real captures of the live site; nothing is mocked.
- It is **cheap:** one extra ~75 kB WebP, loaded only when toggled; a few lines of React; no dependency.
- It is the **only** interactive flourish on the page, so it gets noticed.

Accessibility: a real `radiogroup` (two radio buttons styled as a segmented control), reachable by Tab and arrow keys. The image `alt` changes with the selection, and the Arabic option label has `lang="ar"`. With `prefers-reduced-motion`, the swap is instant; otherwise it is a 150ms crossfade, the page's one moment of motion.

**Featured project = Al Hamdan Nour** (changed from Taj Alras): it's the most polished and most recent, and it carries the centrepiece. Taj Alras leads the secondary list. *Osman to confirm.*

## 5. Principles for this site

1. **The accent means "you can act on this".** If it's teal, it's a link, a button or a control. Nothing decorative is teal.
2. **Every claim points at something live.** Each project has a real screenshot and a working link; no skill appears without a project or credential behind it. No logos wall.
3. **Type carries the hierarchy.** Size, weight and spacing do the work that pills, shadows and coloured boxes do now. A section needs only its heading.
4. **Fast on a phone in Dubai.** No autoplay video, no animation library, no third-party fonts. Target: < 100 kB JS gzipped, LCP < 2.5 s on Lighthouse mobile.

## Things deliberately not used

Pill/eyebrow labels · logo marquee · identical shadowed cards · cream + serif + terracotta · black + acid green · newspaper hairline grids · fade-up on scroll · hover lift on every card · `01 / 02 / 03` numbering · floating dock.
(Hairline dividers between secondary project rows are kept as plain separators, without a broader newspaper styling.)

## Build implications

- **Dependencies to remove:** `motion` (only the dock uses it), `@radix-ui/react-tooltip` (only the dock), the `Marquee`, `Dock`, `Button3d`, `SectionTitle` components, `tw-animate-css`, `@tailwindcss/typography` if the About section no longer needs `prose`. Expected JS drop of roughly a third; to be measured.
- **Dependencies to add:** none. Fonts are self-hosted as files.
- **Assets:** one new WebP, `alhamdannour-ar.webp` (already captured during Phase 3).
- The OG image should be redrawn with the new palette and headline after the build.

---

## Review against the brief

For each choice: *would I produce this for any developer portfolio?*

| Choice | Generic? | Verdict / change |
|---|---|---|
| Teal accent on off-white | Somewhat: teal is a common "dev" colour. | **Kept, revised.** It's already his colour (dock, OG image); pulled darker (`#00715C`) so it reads as ink-like and lab-like instead of minty SaaS. Restricted to actions only, which most portfolios don't do. |
| Paytone One headline | No. Few portfolios use a heavy rounded display face for a full-sentence headline. | **Kept.** It's the one existing asset with personality. |
| Left-aligned single column | Yes, very common. | **Kept on purpose:** it's the plainest way to let the copy lead. What makes the page distinct is the content: the headline, the bilingual centrepiece and the email as headline. |
| Timeline of his path (biology → … → data) | **Yes**, a portfolio trope. | **Cut.** I sketched it first. The path now lives in one sentence in the hero and two in About. |
| Skills as grouped plain text | Not generic compared with the logo marquee most templates use. | **Kept.** "Data: SQL, Power BI (PL-300 in progress)" is honest and specific. *Tool groups drawn from the current skills list; "SQL" inferred from PostgreSQL/Supabase work. Osman to confirm.* |
| Projects: one large, rest as rows | Mildly common. | **Kept**, because hierarchy matters more than novelty here. Rows instead of a card grid avoid the "identical cards" look. |
| Email address as the big contact link | Uncommon. | **Kept.** It's the page's main job; showing the address itself means people can copy it even without a mail client. |
| EN ⇄ AR toggle | Not generic: it only works because of his actual Dubai client work. | **Kept** as the memorable thing (interim). |
| Sticky header | Generic and reintroduces the "covers content" problem. | **Changed to static.** |

**"Remove one accessory" check (done at the plan stage):** I first had a small "Currently: studying for PL-300" status badge in the hero. It repeats About and is a pill in all but name. **Cut.**
