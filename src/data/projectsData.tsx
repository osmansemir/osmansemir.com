import type { Project } from "@/types";

export const projects: Project[] = [
  {
    title: "Mindvale App",
    image: {
      src: "/projects/mindvale.webp",
      alt: "Mindvale article list with search, sort and filter controls and a sidebar of tag filters",
    },
    desc: "Developed a responsive blog platform with JWT authentication, role-based UI, and article workflow management. Implemented real-time search, multi-filter system, markdown editor with live preview, and admin dashboard for content moderation. Featuring dark/light theme toggle, toast notifications, and mobile-first design.",
    tech: [
      "React 18",
      "Vite",
      "Tailwind CSS",
      "shadcn/ui",
      "React Hook Form",
      "Zod",
      "Axios",
    ],
    source: "https://github.com/osmansemir/Mindvale_Blog_Frontend",
    website: "https://mindvale-blog-frontend.vercel.app/",
    note: "Demo backend sleeps when idle, so the first load can take up to a minute.",
  },
  {
    title: "Tajalras.net",
    image: {
      src: "/projects/tajalras.webp",
      alt: "Taj Alras homepage: headline “Wholesale supply for UAE businesses since 2003” beside a dotted globe",
    },
    desc: "A responsive business website for Taj Alras, showcasing trust, global sourcing, and wholesale reliability with modern UI, SEO optimization, and direct WhatsApp contact.",
    tech: [
      "React",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "shadcn/ui",
      "Supabase",
      "PostgreSQL",
    ],
    source: "https://github.com/osmansemir/tajalras.net",
    website: "https://tajalras.net",
  },
  {
    title: "Blog Platform API",
    image: {
      src: "/projects/blog-api.webp",
      alt: "Diagram of the API: requests pass through Helmet and CORS, rate limiting, JWT and role checks, Zod validation and a controller to MongoDB; articles move from draft to pending review to approved or rejected",
    },
    desc: "Built a secure RESTful API with JWT authentication, role-based access control (User/Author/Admin), and article workflow management (draft/review/approval system). Implemented full-text search, advanced filtering, pagination, and comprehensive security measures including rate limiting and input validation. Architected with Express.js and MongoDB, featuring robust error handling and logging.",
    tech: [
      "Node.js",
      "Express.js",
      "MongoDB",
      "JWT",
      "Zod",
      "bcryptjs",
      "Winston",
      "Helmet",
    ],
    source: "https://github.com/osmansemir/Mindvale_Blog_Backend",
  },
];
