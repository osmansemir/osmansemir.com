# Copy draft: for Osman's approval

Source of truth: `src/data/content.ts` (page copy) and `src/data/projects.ts` (projects).
Positioning (Osman, 2026-12-05): **both** developer and data-analyst roles, **plus** freelance work for businesses.

## Hero
**Headline:** I build websites and data tools for businesses in Dubai.
**Supporting:** Full-stack developer, now adding data analytics. I came to code from applied biology, research and teaching. Open to freelance projects and full-time roles.
**Actions:** Email me (primary) · See my work

*Why:* the headline speaks to freelance clients. The supporting line covers recruiters for both role types ("full-stack developer, now adding data analytics" plus "full-time roles") and tells the biology → research → teaching → code story.

## About
I studied applied biology and worked in research and teaching before I taught myself to code.

Today I build full-stack web apps with React, Next.js, Node.js and PostgreSQL, and I'm studying for Microsoft's PL-300 (Power BI) certification so I can turn a business's data into reports people use.

*Removed:* "passionate about continuous learning", "simple, elegant digital solutions", the MERN acronym spelled out.

## Projects (featured first)

| | Summary | Challenge | Stack |
|---|---|---|---|
| **Taj Alras** ★ | Website for Taj Alras, a Dubai wholesale supplier, so retailers and trade buyers can browse products by category and ask for a quote. | A product catalogue stored in Supabase, with pages built for search engines and a one-tap WhatsApp enquiry on every product. | Next.js, TypeScript, Supabase, Tailwind CSS |
| **Al Hamdan Nour** | Product catalogue for Al Hamdan Nour, a Dubai trading company, showing its Faster Clean cleaning range to supermarkets, hotels and resellers. | English and right-to-left Arabic from one codebase, with every product page, WhatsApp enquiry, sitemap and search listing generated from a single data file. | Next.js, TypeScript, Tailwind CSS, Cloudflare |
| **Mindvale** | A multi-author blog where authors draft articles and admins review them before they go live. | One interface that changes with the reader's role (reader, author or admin), with instant search, tag filters and a markdown editor with live preview. | React, Vite, Tailwind CSS, React Hook Form, Zod |
| **Mindvale API** | The REST API behind Mindvale: 22 endpoints covering sign-in, users and article publishing. | A draft → review → approve workflow enforced by JWT roles, with rate limiting, request validation and structured logging. | Node.js, Express, MongoDB, JWT, Zod |

Taj Alras is featured because it is real client work, which matters most to freelance visitors.
Button labels: **View live site** · **View source**.

## Contact
**Heading:** Have a project or a role in mind?
**Body:** Tell me about it. Email is the quickest way to reach me.
**Actions:** Email me (primary) · Download resume (secondary). The address is shown in plain text below.
*Removed:* "I don't respond to sales or spam."

## Meta (index.html)
**Title:** Osman Semir – Websites and data tools in Dubai
**Description:** Osman Semir is a full-stack developer in Dubai building websites and data tools with React, Next.js, Node.js and PostgreSQL. Open to freelance projects and full-time roles.

## Open `{{OSMAN:…}}` items

| # | Item | Where | Blocks |
|---|---|---|---|
| 1 | ~~Hero headline~~: kept for now (2026-12-05) | `content.ts` | — |
| 2 | Data projects (incl. Bradley-Terry): Osman will add later | `projects.ts` (end) | Data centrepiece (Phase 5); until then the "data tools" claim has no project behind it |
| 3 | ~~Taj Alras "challenge" line~~: checked against the repo; "quote" → "enquiry" (2026-12-05) | `projects.ts` | — |
| 4 | Mindvale demo backend is down; Osman will fix it, so links stay as they are | `projects.ts` | — |
| 5 | ~~Resume~~: keep the current PDF for now | `content.ts` | — |
| 6 | Any measurable Taj Alras result (launch date, enquiries)? Optional | — | — |
| 7 | Any project to remove? | — | — |
| 8 | `alhamdannour-web` repo is private: make it public for a "View source" link? | `projects.ts` | — |
