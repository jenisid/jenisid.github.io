/**
 * Structured conversation tree for the Floris portfolio assistant.
 * Stored as plain data objects (no raw HTML) to prevent XSS.
 */
export const responses = {
  start: {
    blocks: [
      {
        type: "text",
        text: "Hi! Welcome! I'm Floris, the interactive assistant created by Mr. JENIS.",
      },
      {
        type: "text",
        text: "I can help you explore this portfolio, learn more about Mr. JENIS, and guide you to the right section.",
        muted: true,
      },
      {
        type: "heading",
        text: "Select an option to begin:",
      },
    ],
    options: [
      { text: "About Mr. JENIS", next: "about" },
      { text: "Portfolio", next: "portfolio" },
      { text: "Blog & Learning", next: "blog" },
      { text: "Collaboration", next: "collab" },
      { text: "Contact", next: "contact" },
    ],
  },

  about: {
    blocks: [
      { type: "heading", text: "About Mr. JENIS" },
      {
        type: "text",
        text: "Mr. JENIS is a Natural Science student with a strong interest in mathematics, analytical thinking, and structured problem solving.",
        muted: true,
      },
      {
        type: "text",
        text: "His focus is building solid fundamentals while continuously improving logical reasoning and technical capabilities.",
        muted: true,
      },
      { type: "heading", text: "Core Interests" },
      {
        type: "list",
        items: [
          "Mathematics",
          "Analytical Thinking",
          "Problem Solving",
          "Continuous Learning",
        ],
      },
      {
        type: "link",
        label: "View full About section",
        href: "#about",
      },
    ],
    options: [
      { text: "Mindset & Skills", next: "skills" },
      { text: "Social Links", next: "social" },
      { text: "Back", next: "start" },
    ],
  },

  skills: {
    blocks: [
      { type: "heading", text: "Mindset & Skills" },
      {
        type: "text",
        text: "Mr. JENIS is focused on developing strong analytical thinking and long-term learning foundations.",
        muted: true,
      },
      {
        type: "list",
        items: [
          "Logical reasoning",
          "Structured problem solving",
          "Analytical thinking",
          "Deep understanding approach",
          "Long-term learning mindset",
        ],
      },
      {
        type: "text",
        text: "Continuous growth through disciplined learning.",
        small: true,
      },
    ],
    options: [
      { text: "Back to About", next: "about" },
      { text: "Main Menu", next: "start" },
    ],
  },

  social: {
    blocks: [
      { type: "heading", text: "Social Links" },
      {
        type: "text",
        text: "Connect and follow Mr. JENIS through these platforms:",
        muted: true,
      },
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
      {
        type: "text",
        text: "Open for connections and collaboration.",
        small: true,
      },
    ],
    options: [
      { text: "Back", next: "about" },
      { text: "Main Menu", next: "start" },
    ],
  },

  portfolio: {
    blocks: [
      { type: "heading", text: "Portfolio" },
      {
        type: "text",
        text: "Projects are being built and refined as part of an ongoing learning journey in science, math, and technology.",
        muted: true,
      },
      { type: "heading", text: "Featured Project" },
      {
        type: "links",
        items: [
          {
            label: "Floneta — Interactive Storytelling Web App",
            href: "https://floneta.vercel.app/",
            external: true,
          },
        ],
      },
      {
        type: "link",
        label: "View Portfolio section",
        href: "#portfolio",
      },
      {
        type: "text",
        text: "New projects will be added progressively.",
        small: true,
      },
    ],
    options: [
      { text: "Future Plans", next: "future" },
      { text: "Back", next: "start" },
    ],
  },

  future: {
    blocks: [
      { type: "heading", text: "Future Plans" },
      {
        type: "list",
        items: [
          "Build real-world projects",
          "Share learning journey",
          "Improve analytical skills",
          "Expand technical knowledge",
        ],
      },
      {
        type: "text",
        text: "This portfolio will continue evolving over time.",
        small: true,
      },
    ],
    options: [
      { text: "Back to Portfolio", next: "portfolio" },
      { text: "Main Menu", next: "start" },
    ],
  },

  blog: {
    blocks: [
      { type: "heading", text: "Blog & Learning" },
      {
        type: "text",
        text: "This section will include insights and learning materials:",
        muted: true,
      },
      {
        type: "list",
        items: [
          "Learning notes",
          "Technical insights",
          "Science topics",
          "Personal development",
        ],
      },
      {
        type: "link",
        label: "Go to Blog section",
        href: "#blog",
      },
      {
        type: "text",
        text: "Articles will be published soon.",
        small: true,
      },
    ],
    options: [
      { text: "Learning Philosophy", next: "learning" },
      { text: "Back", next: "start" },
    ],
  },

  learning: {
    blocks: [
      { type: "heading", text: "Learning Philosophy" },
      {
        type: "list",
        items: [
          "Long-term learning mindset",
          "Consistency over intensity",
          "Understanding over memorization",
          "Learning through building",
        ],
      },
      {
        type: "text",
        text: "Growth through continuous improvement.",
        small: true,
      },
    ],
    options: [
      { text: "Back to Blog", next: "blog" },
      { text: "Main Menu", next: "start" },
    ],
  },

  collab: {
    blocks: [
      { type: "heading", text: "Collaboration" },
      {
        type: "text",
        text: "Open to collaboration opportunities:",
        muted: true,
      },
      {
        type: "list",
        items: [
          "Learning collaboration",
          "Small projects",
          "Knowledge sharing",
        ],
      },
      { type: "heading", text: "Focus Areas" },
      {
        type: "list",
        items: ["Science", "Technology", "Education"],
      },
      {
        type: "text",
        text: "Collaboration drives better learning.",
        small: true,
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
        type: "text",
        text: "You can reach Mr. JENIS through:",
        muted: true,
      },
      {
        type: "keyValueList",
        items: [
          { label: "Email", value: "contact.jenis@gmail.com" },
          { label: "Form", value: "Website contact form" },
        ],
      },
      {
        type: "link",
        label: "Go to Contact section",
        href: "#contact",
      },
      {
        type: "text",
        text: "Messages are always welcome.",
        small: true,
      },
    ],
    options: [
      { text: "Social Links", next: "social" },
      { text: "Back", next: "start" },
    ],
  },

  fallback: {
    blocks: [
      { type: "text", text: "I didn't understand that request." },
      {
        type: "text",
        text: "Please choose one of the available options.",
        muted: true,
      },
    ],
    options: [{ text: "Main Menu", next: "start" }],
  },
};
