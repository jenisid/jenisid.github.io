# Jen App: JENIS Portfolio

Personal portfolio website hosted on GitHub Pages at [jenisid.github.io](https://jenisid.github.io/).

## Tech Stack

- Semantic HTML5 and accessibility (ARIA, skip link, keyboard focus handling)
- Tailwind CSS v4 (`@tailwindcss/cli`)
- Modular Vanilla JavaScript (ES Modules, DOM rendering without `innerHTML`)
- Prettier and `prettier-plugin-tailwindcss`

## Project Structure

```text
.
├── index.html                  # Main entry page (SEO, CSP, JSON-LD, sections)
├── 404.html                    # Custom GitHub Pages 404 page (noindex, follow)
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
    │   └── images/             # Profile (WebP/PNG), project preview (WebP), OG image
    ├── css/
    │   ├── input.css           # Tailwind CSS source, theme tokens, base rules
    │   └── output.css          # Compiled & minified production CSS
    └── js/
        ├── main.js             # ES module bootstrapper
        ├── data/
        │   └── responses.js    # Structured Floris conversation data
        └── modules/
            ├── chatbot.js      # Floris assistant dialog (focus trap, safe DOM)
            ├── contact.js      # Contact form validation, copy email, mailto handler
            └── navbar.js       # Sticky header & mobile menu controller
```

## Scripts

- `npm run dev` - Watch and compile Tailwind CSS during development.
- `npm run build` - Compile and minify CSS for production (`src/css/output.css`).
- `npm run format` - Format code with Prettier and sort Tailwind classes.
- `npm run format:check` - Verify formatting without modifying files.
