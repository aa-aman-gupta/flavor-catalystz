# Flavor Catalystz — website

Marketing homepage for **Flavor Catalystz** (flavorcatalyst.com), a food & beverage formulation and product development consultancy in Noida, India. Built from the approved desktop (1440px) and mobile (390px) designs. It's a single responsive page.

## Stack
- Plain HTML, CSS and JavaScript. No framework, no build step, no dependencies.
- `index.html`: all markup, in section order.
- `css/styles.css`: one stylesheet with numbered sections (see its header comment).
- `js/main.js`: all interactions, as one IIFE with numbered sections.
- Fonts: DM Sans (body) and IBM Plex Mono (small labels) from Google Fonts. Headings use `'Helvetica Neue', Helvetica, Arial`, a system font that is **not** loaded as a webfont (see Open tasks).

Run it locally with any static server from this folder:
```
python3 -m http.server 8000   # then open http://localhost:8000
# or: npx serve .
```

## Brand rules (from the client brief, do not change)
| Token | Value | Use |
|---|---|---|
| `--white` | #FFFFFF | main background |
| `--red` | #D62828 | primary buttons, accents |
| `--grey-50` | #F5F5F5 | secondary backgrounds |
| `--ink` | #222222 | text, dark panels |

- On dark backgrounds, red **text** uses `--red-light` (#FF6B6B) or `--red-soft` (#FF8A8A) for contrast. White on #D62828 is fine (5.0:1).
- CTA labels come from the brief: **Get a Consultation**, **Discuss Your Product Idea**, **Contact Us**.
- Buttons are fully rounded (`border-radius: 999px`).
- Content rule: don't invent new marketing copy. Text comes from the brief or the client's current site. Functional UI text (errors, labels) is fine.

## Page sections (in order)
Utility bar → sticky header (transparent over the hero) → 1 Hero (video) → 2 About → 3 Core Services (dark inset panel) → 4 Product Development Process → 5 Why Choose Us → 6 Industries We Serve (grey inset panel + ribbon) → 7 Contact / enquiry form → 8 Footer (dark inset panel) → mobile action bar (phones only).

## Conventions
- **No inline styles.** Exceptions: per-image `object-position` and the per-card animation delay on the Industries packs.
- Class names are block-scoped, BEM-like: `.svc-card`, `.svc-card__title`, `.svc-card--featured`. Shared components: `.btn`, `.btn--red|white|dark|xl|sm`, `.btn-circle--*`, `.pill`, `.pill--dark|white`, `.section-head`, `.h2`, `.lead`.
- Use the CSS custom properties in `:root` instead of hard-coding colours.
- Breakpoints (desktop-first): `1100px` (Process wraps to 3×2, two-column cards), `960px` (hamburger menu, single-column Why/Contact), `760px` (phone layout that matches the 390px design: services swipe rail, process accordion, mobile action bar).
- JS hooks use `data-*` attributes (`data-header`, `data-steps`, `data-enquiry`…), never styling classes.

## Motion & accessibility
- `html.is-paused` pauses everything that moves: hero video, rotating word, Process auto-play, spinning badge, floating packs, ribbon, glows. It's toggled by the hero pause button and set automatically when `prefers-reduced-motion: reduce`.
- Any new animation must respect `.is-paused` and the reduced-motion media query (see section 15 of the CSS).
- Process: auto-plays every 4.2s only when visible, not on phones, not while hovered or focused. Each step header is a `<button>` with `aria-expanded`.
- Keep WCAG AA: 4.5:1 body text, visible focus (`:focus-visible` outline), 44px minimum touch targets, real `<label>`s (`.sr-only` where the design hides them), decorative images with `alt=""` and `aria-hidden`.

## Assets
`assets/images/` holds the named JPGs; `assets/video/hero-loop.mp4` is the muted hero loop, with `hero-poster.jpg` as its poster. The Industries product packs are inline SVG and use shared gradients (`#pk-body`, `#pk-red`, `#pk-dark`) defined once in the hidden `.sr-defs` SVG.

## Open tasks (next steps)
1. **Enquiry form backend:** `js/main.js` section 6 has a `TODO`. Connect it to an API, form service or email endpoint, and add spam protection.
2. **Newsletter:** connect it to the email provider (same file, `TODO`).
3. **Heading font:** Helvetica Neue isn't licensed as a webfont. Buy a webfont licence or choose a web-safe alternative, then self-host it.
4. **Language switcher** (EN / हिं / عر) links to `#top`. Build the translations; Arabic needs `dir="rtl"`.
5. **Privacy Policy / Terms** pages: footer links are placeholders.
6. **Performance:** convert images to WebP/AVIF with `srcset`, lazy-load below-the-fold images (`loading="lazy"`), compress the hero video, and add a favicon.
7. **SEO:** add an absolute `og:image` URL, structured data (Organization / LocalBusiness), sitemap.xml and robots.txt.
8. **Hero video:** it was AI-generated and has some made-up label text on the beakers. Replace it with real footage when available.

## Checking changes
Open the page at 1440px and 390px wide (DevTools device mode) and compare with the design. Test keyboard navigation, the menu, the Process steps, form validation and success, and the pause button. Make sure the page has no horizontal scroll at 1280 / 1024 / 820 / 390 / 360.
