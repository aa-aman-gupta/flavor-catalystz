# Flavor Catalystz — Homepage

Responsive homepage for Flavor Catalystz, a food & beverage formulation and product development consultancy, built in plain HTML, CSS and JavaScript from the approved desktop and mobile designs.

## Quick start
```bash
cd flavor-catalystz
python3 -m http.server 8000     # or: npx serve .
```
Then open http://localhost:8000.

To keep building with Claude Code, open this folder in a terminal and run `claude`. `CLAUDE.md` gives it the brief, design rules, conventions and open tasks.

## Structure
```
flavor-catalystz/
├── index.html          # all sections, in page order
├── css/styles.css      # tokens, components, sections, responsive, motion
├── js/main.js          # header, menu, hero, process steps, forms
├── assets/
│   ├── images/         # photos used on the page (named by section)
│   └── video/          # hero-loop.mp4 (muted background video)
├── CLAUDE.md           # project guide for Claude Code
└── README.md
```

## What's included
- One page that adapts from desktop (1440px) through tablet to phone (390px), matching both designs.
- Interactions: transparent-to-solid sticky header, mobile menu, rotating hero word, pause/play for all motion, auto-playing Process steps (accordion on phones), swipe rail for Services on phones, enquiry form with validation and success state, newsletter field, scrolling ribbon, hover effects.
- Accessibility: semantic landmarks, skip link, labelled form fields, keyboard-operable Process steps, visible focus, reduced-motion support.

## Next steps
See **Open tasks** in `CLAUDE.md`: form backend, newsletter provider, heading webfont, translations, legal pages, image/video optimisation and SEO.

## Deploying
It's a static site: upload the folder to any host (Netlify, Vercel, GitHub Pages, cPanel). No build step is needed.
