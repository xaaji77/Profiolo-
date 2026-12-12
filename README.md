# Apdow Jr — web builds, UI/UX, and visual identity

The public portfolio for **Apdow Jr**, a one-person design and development practice, with **Taqib Creative** as the print and identity arm.

The live page is a single, conversion-focused landing page: hero and project switcher, capabilities marquee, selected work and Taqib Creative archive, About, services, process, and a contact form that opens a prefilled email draft. The earlier "Qimeee" working title has been retired.

## Stack

- React 19 + Vite 8
- Custom CSS design system in `src/index.css`
- Self-hosted WOFF2 fonts in `public/fonts/`, declared in `src/fonts.css` (no third-party font requests)
- Lucide icons plus one LinkedIn glyph from `react-icons`
- No animation library, no client-side router, no API calls
- `scripts/prerender.js` renders the page to static HTML at build time; the client hydrates it

## Page structure

1. Sticky nav with active-section tracking, a persistent "Start a project" CTA, and an accessible mobile menu (the CTA is repeated inside the menu on small screens)
2. Hero with project switcher, trust stats, and primary actions
3. Capabilities marquee (pauses on hover or keyboard focus)
4. Selected work: MideSync, Muke E, Apex Trail, and Taqib Creative
5. Taqib Creative archive with category filters and a native-dialog lightbox
6. About Apdirahman / Apdow Jr
7. Services, four-step process, and contact form
8. Footer outside the `<main>` landmark

## Development

```bash
npm install
npm run dev      # http://localhost:5173
npm run lint     # oxlint
npm run build    # production build + prerender
npm run preview  # preview the production build
```

There is currently no automated test runner or browser test suite configured. `lint` and `build` are the available repository checks.

## Active source files

| File | Purpose |
| --- | --- |
| `src/App.jsx` | Page composition, work data, services, process |
| `src/components/SiteHeader.jsx` | Navigation, active-section tracking, mobile menu, scroll lock, Escape handling |
| `src/components/ContactSection.jsx` | Contact copy, email copy action, social links |
| `src/components/ContactForm.jsx` | Accessible validation, email-draft success state |
| `src/components/StudioShowcase.jsx` | Hero project tabs and keyboard interactions |
| `src/components/StudioAbout.jsx` | About section and portrait |
| `src/components/TaqibArchive.jsx` | Local archive images, filters, lightbox |
| `src/components/MideDashboard.jsx` | Decorative MideSync dashboard illustration |
| `src/components/Wordmark.jsx` | Header/footer wordmark |
| `src/index.css` | Design system, responsive rules, focus and motion handling |
| `src/fonts.css` | Self-hosted `@font-face` declarations |
| `index.html` | Metadata, font preloads, canonical/OG/Twitter tags, JSON-LD |
| `vercel.json` | Security headers and CSP for the Vercel deployment |

## Content and assets

- Brand-level values, email, GitHub, LinkedIn, CV, and the live enquiry-form options: `src/data/site.js`
- Page copy, stats, and work entries: `src/App.jsx` and the active components above
- Self-hosted font files and OFL licenses: `public/fonts/`
- Taqib archive artwork: optimised local WebP files in `public/images/taqib/`
- Portrait: `public/images/portrait-800.webp`
- Apex poster: `public/images/poster-apex-800.webp`
- CV: `public/Apdirahman-ApdowJr-CV.pdf`

All runtime imagery is served locally. The archive uses 600px previews with 1200px sources where the layout benefits from them.

## Contact form

Validation runs in the browser with visible errors and no backend. A valid submission opens a `mailto:` draft and then shows a success state explaining that nothing was sent automatically, with a copy-draft fallback. Update the address in `src/data/site.js`.

## SEO and deployment

- Canonical URL: `https://apdowjr.vercel.app/`
- `public/robots.txt` and `public/sitemap.xml` describe the single public page
- `vercel.json` adds baseline security headers; the CSP allows only self-hosted fonts and the prerendered JSON-LD hash
- The site is built for Vercel as a static Vite app

## Historical design notes

[`docs/redesign-notes.md`](docs/redesign-notes.md) records the earlier redesign exploration. Some sections describe components and sections that are no longer in the live page; treat the code above as the source of truth.
