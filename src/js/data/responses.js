// Conversation data is stored as plain blocks (no raw HTML) to avoid XSS.
export const responses = {
  start: {
    blocks: [
      {
        type: "text",
        text: "Hey there, I'm Floris. I keep track of everything on JENIS's site so you don't have to scroll around guessing.",
      },
      {
        type: "text",
        text: "Where should we start?",
        muted: true,
      },
    ],
    options: [
      { text: "About JENIS", next: "about" },
      { text: "Projects", next: "portfolio" },
      { text: "Study notes", next: "blog" },
      { text: "Collaboration", next: "collab" },
      { text: "Contact", next: "contact" },
    ],
  },

  about: {
    blocks: [
      { type: "heading", text: "About JENIS" },
      {
        type: "text",
        text: "JENIS is a Natural Science student from Indonesia. Most of his study time goes into mathematics, science coursework, and small web projects.",
        muted: true,
      },
      {
        type: "list",
        items: [
          "Natural science and math coursework",
          "Analytical problem solving",
          "Frontend HTML, CSS, and JavaScript",
        ],
      },
      {
        type: "link",
        label: "Jump to About section",
        href: "#about",
      },
    ],
    options: [
      { text: "Study approach", next: "skills" },
      { text: "Social links", next: "social" },
      { text: "Back", next: "start" },
    ],
  },

  skills: {
    blocks: [
      { type: "heading", text: "Study approach" },
      {
        type: "text",
        text: "JENIS prefers working through concepts step by step rather than memorizing formulas, and builds small sites to practice what he reads.",
        muted: true,
      },
      {
        type: "list",
        items: [
          "Breaking problems into smaller steps",
          "Writing notes to check understanding",
          "Building small web apps for practice",
        ],
      },
    ],
    options: [
      { text: "Back to About", next: "about" },
      { text: "Main menu", next: "start" },
    ],
  },

  social: {
    blocks: [
      { type: "heading", text: "Social links" },
      {
        type: "links",
        items: [
          {
            label: "LinkedIn",
            href: "https://linkedin.com/in/jenisid",
            external: true,
          },
          {
            label: "GitHub",
            href: "https://github.com/jenisid",
            external: true,
          },
          {
            label: "Instagram",
            href: "https://instagram.com/jenis_id",
            external: true,
          },
          {
            label: "TikTok",
            href: "https://tiktok.com/@jenis_id",
            external: true,
          },
        ],
      },
    ],
    options: [
      { text: "Back", next: "about" },
      { text: "Main menu", next: "start" },
    ],
  },

  portfolio: {
    blocks: [
      { type: "heading", text: "Projects" },
      {
        type: "text",
        text: "One project is listed right now. More will be added here once they are ready to share.",
        muted: true,
      },
      {
        type: "links",
        items: [
          {
            label: "Floneta: interactive story web app",
            href: "https://floneta.vercel.app/",
            external: true,
          },
        ],
      },
      {
        type: "link",
        label: "Jump to Projects section",
        href: "#portfolio",
      },
    ],
    options: [
      { text: "What is next", next: "future" },
      { text: "Back", next: "start" },
    ],
  },

  future: {
    blocks: [
      { type: "heading", text: "What is next" },
      {
        type: "list",
        items: [
          "Publish the first three study notes",
          "Build and document more web projects",
          "Keep sharpening math and science fundamentals",
        ],
      },
    ],
    options: [
      { text: "Back to Projects", next: "portfolio" },
      { text: "Main menu", next: "start" },
    ],
  },

  blog: {
    blocks: [
      { type: "heading", text: "Study notes" },
      {
        type: "text",
        text: "No articles are published yet. Planned first topics are Learning in public, Mathematical thinking, and Building on the web.",
        muted: true,
      },
      {
        type: "link",
        label: "Jump to Notes section",
        href: "#blog",
      },
    ],
    options: [
      { text: "Note format", next: "learning" },
      { text: "Back", next: "start" },
    ],
  },

  learning: {
    blocks: [
      { type: "heading", text: "Planned note format" },
      {
        type: "text",
        text: "Short write-ups explaining what JENIS tried, what broke, and what worked, covering coursework and small web builds.",
        muted: true,
      },
    ],
    options: [
      { text: "Back to Notes", next: "blog" },
      { text: "Main menu", next: "start" },
    ],
  },

  collab: {
    blocks: [
      { type: "heading", text: "Collaboration" },
      {
        type: "text",
        text: "JENIS is open to study groups, small web projects, and conversations about science, math, or education.",
        muted: true,
      },
      {
        type: "link",
        label: "Jump to Collaboration section",
        href: "#collaboration",
      },
    ],
    options: [
      { text: "Contact", next: "contact" },
      { text: "Back", next: "start" },
    ],
  },

  contact: {
    blocks: [
      { type: "heading", text: "Contact" },
      {
        type: "keyValueList",
        items: [
          { label: "Email", value: "contact.jenis@gmail.com" },
          { label: "Form", value: "Contact section on this page" },
        ],
      },
      {
        type: "link",
        label: "Jump to Contact section",
        href: "#contact",
      },
    ],
    options: [
      { text: "Social links", next: "social" },
      { text: "Back", next: "start" },
    ],
  },

  fallback: {
    blocks: [
      { type: "text", text: "Hmm, I don't have a note for that one yet." },
      {
        type: "text",
        text: "Try one of the buttons below instead.",
        muted: true,
      },
    ],
    options: [{ text: "Main menu", next: "start" }],
  },
};
