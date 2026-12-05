// All project content lives here. Components only render it.
// Lines marked {{OSMAN:…}} need Osman's confirmation or input.

export interface ProjectLinks {
  /** Live site or demo. */
  live?: string;
  /** Source repository. */
  source?: string;
}

export interface Project {
  /** Stable id, used as React key and for anchors. */
  id: string;
  title: string;
  /** One line: what it is and who it's for. */
  summary: string;
  /** One line: the interesting problem solved. */
  challenge: string;
  /** Top 4–5 technologies only. */
  stack: string[];
  links: ProjectLinks;
  /** The one project shown large. */
  featured: boolean;
  /** 1200×675 WebP in public/projects/. */
  image: { src: string; alt: string };
  /** Optional short caveat shown under the links. */
  note?: string;
  /**
   * Alternative views of the same project, switched with a toggle under the
   * image (the featured project's EN ⇄ AR centrepiece). The first one should
   * match `image`.
   */
  views?: {
    caption: string;
    options: {
      id: string;
      label: string;
      lang: string;
      image: { src: string; alt: string };
    }[];
  };
}

export const projects: Project[] = [
  {
    id: "tajalras",
    title: "Taj Alras",
    summary:
      "Website for Taj Alras, a Dubai wholesale supplier, so retailers and trade buyers can browse products by category and ask for a quote.",
    // {{OSMAN: confirm — the Supabase catalogue detail is inferred from the stack list.}}
    challenge:
      "A product catalogue stored in Supabase, with pages built for search engines and a one-tap WhatsApp quote on every product.",
    stack: ["Next.js", "TypeScript", "Supabase", "Tailwind CSS"],
    links: {
      live: "https://tajalras.net",
      source: "https://github.com/osmansemir/tajalras.net",
    },
    featured: false,
    image: {
      src: "/projects/tajalras.webp",
      alt: "Taj Alras homepage: headline “Wholesale supply for UAE businesses since 2003” beside a dotted globe",
    },
  },
  {
    id: "alhamdannour",
    title: "Al Hamdan Nour",
    summary:
      "Product catalogue for Al Hamdan Nour, a Dubai trading company, showing its Faster Clean cleaning range to supermarkets, hotels and resellers.",
    challenge:
      "English and right-to-left Arabic from one codebase, with every product page, WhatsApp enquiry, sitemap and search listing generated from a single data file.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Cloudflare"],
    links: {
      live: "https://alhamdannour.com",
      // {{OSMAN: repo is private; make it public to add a "View source" link.}}
    },
    featured: true,
    image: {
      src: "/projects/alhamdannour.webp",
      alt: "Al Hamdan Nour homepage in English: headline “Extra-power cleaning, supplied in bulk across Dubai” beside Faster Clean detergent bottles and soap packs",
    },
    views: {
      caption: "Same site, same code: Arabic pages flip to right-to-left.",
      options: [
        {
          id: "en",
          label: "English",
          lang: "en",
          image: {
            src: "/projects/alhamdannour.webp",
            alt: "Al Hamdan Nour homepage in English: headline “Extra-power cleaning, supplied in bulk across Dubai” beside Faster Clean detergent bottles and soap packs",
          },
        },
        {
          id: "ar",
          label: "العربية",
          lang: "ar",
          image: {
            src: "/projects/alhamdannour-ar.webp",
            alt: "The same homepage in Arabic, laid out right to left: logo and headline on the right, products on the left",
          },
        },
      ],
    },
  },
  {
    id: "mindvale",
    title: "Mindvale",
    summary:
      "A multi-author blog where authors draft articles and admins review them before they go live.",
    challenge:
      "One interface that changes with the reader's role (reader, author or admin), with instant search, tag filters and a markdown editor with live preview.",
    stack: ["React", "Vite", "Tailwind CSS", "React Hook Form", "Zod"],
    links: {
      // {{OSMAN: the demo backend (mindvale-api.onrender.com) is down. Revive it, or remove this link.}}
      live: "https://mindvale-blog-frontend.vercel.app/",
      source: "https://github.com/osmansemir/Mindvale_Blog_Frontend",
    },
    featured: false,
    image: {
      src: "/projects/mindvale.webp",
      alt: "Mindvale article list with search, sort and filter controls and a sidebar of tag filters",
    },
    note: "The demo backend sleeps when idle, so the first load can take up to a minute.",
  },
  {
    id: "mindvale-api",
    title: "Mindvale API",
    summary:
      "The REST API behind Mindvale: 22 endpoints covering sign-in, users and article publishing.",
    challenge:
      "A draft → review → approve workflow enforced by JWT roles, with rate limiting, request validation and structured logging.",
    stack: ["Node.js", "Express", "MongoDB", "JWT", "Zod"],
    links: {
      source: "https://github.com/osmansemir/Mindvale_Blog_Backend",
    },
    featured: false,
    image: {
      src: "/projects/blog-api.webp",
      alt: "Diagram of the API: requests pass through Helmet and CORS, rate limiting, JWT and role checks, Zod validation and a controller to MongoDB; articles move from draft to pending review to approved or rejected",
    },
  },
  // {{OSMAN: Bradley-Terry Premier League / Champions League rankings — needs repo or data link.}}
];
