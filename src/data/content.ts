// Page copy. Components render this; edit words here, not in JSX.
// Lines marked {{OSMAN:…}} need Osman's confirmation or input.

export const EMAIL = "hello@osmansemir.com";

export const content = {
  hero: {
    // {{OSMAN: confirm or edit the headline.}}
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

  skills: {
    heading: "Tools I use",
  },

  contact: {
    heading: "Have a project or a role in mind?",
    body: "Tell me about it. Email is the quickest way to reach me.",
    primaryCta: "Email me",
    // {{OSMAN: is public/resume.pdf current?}}
    secondaryCta: "Download resume",
  },
} as const;
