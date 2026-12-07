// Page copy. Components render this; edit words here, not in JSX.
// Lines marked {{OSMAN:…}} need Osman's confirmation or input.

export const EMAIL = "hello@osmansemir.com";
export const LINKS = {
  github: "https://github.com/osmansemir",
  linkedin: "https://www.linkedin.com/in/osman-semir/",
  resume: "/resume.pdf",
  blog: "https://blog.osmansemir.com",
};

export const content = {
  nav: [
    { href: "/#work", label: "Work" },
    { href: "/#about", label: "About" },
    { href: "/#contact", label: "Contact" },
    { href: LINKS.blog, label: "Blog" },
  ],

  hero: {
    // Kept for now (Osman, 2026-12-05); revisit once data projects are added.
    headline: "I build websites and data tools for businesses in Dubai.",
    supporting:
      "Full-stack developer, now adding data analytics. I came to code from applied biology, research and teaching. Open to freelance projects and full-time roles.",
    primaryCta: "Email me",
    secondaryCta: "See my work",
  },

  about: {
    heading: "About",
    paragraphs: [
      "I studied applied biology and worked in research and teaching before I taught myself to code.",
      "Today I build full-stack web apps with React, Next.js, Node.js and PostgreSQL, and I'm studying for Microsoft's PL-300 (Power BI) certification so I can turn a business's data into reports people use.",
    ],
  },

  projects: {
    heading: "Work",
    liveLabel: "View live site",
    sourceLabel: "View source",
  },

  tools: {
    heading: "Tools I use",
    groups: [
      {
        name: "Frontend",
        items: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
      },
      {
        name: "Backend",
        items: ["Node.js", "Express", "PostgreSQL", "Supabase", "MongoDB"],
      },
      { name: "Data", items: ["SQL", "Power BI (studying for PL-300)"] },
    ],
  },

  contact: {
    heading: "Have a project or a role in mind?",
    body: "Tell me about it. Email is the quickest way to reach me.",
    primaryCta: "Email me",
    secondaryCta: "Download resume (PDF)",
  },
} as const;
