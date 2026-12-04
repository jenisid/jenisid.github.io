# Jen App — JENIS Portfolio

Personal portfolio website hosted on GitHub Pages at [jenisid.github.io](https://jenisid.github.io/).

## Tech Stack

- Semantic HTML5 + Accessibility (ARIA, keyboard navigation)
- Tailwind CSS v4 (`@tailwindcss/cli`)
- Modular Vanilla JavaScript (ES Modules, XSS-safe DOM rendering)
- Prettier + `prettier-plugin-tailwindcss`

## Project Structure

```text
.
├── index.html                  # Main entry page (SEO, CSP, JSON-LD, sections)
├── favicon.ico                 # Root fallback favicon for browsers & crawlers
├── site.webmanifest            # Web app manifest
├── robots.txt                  # Search engine crawling rules
├── sitemap.xml                 # XML sitemap for Google Search
├── package.json                # Build & formatting scripts
├── .prettierrc                 # Prettier configuration
├── .prettierignore             # Files excluded from formatting
├── .gitignore                  # Git ignore rules
└── src/
    ├── assets/
    │   ├── icons/              # Favicons, Apple Touch icon, PWA manifest icons
    │   └── images/             # Profile, project previews, and Open Graph image
    ├── css/
    │   ├── input.css           # Tailwind CSS source & custom utilities
    │   └── output.css          # Compiled & minified production CSS
    └── js/
        ├── main.js             # ES module bootstrapper
        ├── data/
        │   └── responses.js    # Structured chatbot conversation data
        └── modules/
            ├── chatbot.js      # Floris assistant UI (safe DOM rendering)
            ├── contact.js      # Contact form validation & mailto handler
            └── navbar.js       # Sticky header & mobile menu controller
```

## Scripts

- `npm run dev` — Watch and compile Tailwind CSS during development.
- `npm run build` — Compile and minify CSS for production (`src/css/output.css`).
- `npm run format` — Format code with Prettier and sort Tailwind classes.
- `npm run format:check` — Verify formatting without modifying files.
