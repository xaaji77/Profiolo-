# Apdow Jr landing page — design & conversion notes

**Scope:** the single-page site in the original screenshot (`https://apdowjr.vercel.app/`), then refined and re-positioned as **Apdow Jr**.
**Delivered as:** a rebuilt React landing page in this branch, plus this document.
**Preview:** run `npm run dev` (the design is also deployable as-is).

> **Status (December 2026):** sections 1–12 record the earlier Tailwind-era design iterations and are kept as history. The live page has since been rebuilt with a plain-CSS design system and a new component set. Section 13 documents the current implementation; treat the code as the source of truth when the two disagree.

---

## 1. What Apdow Jr offers, who it is for, and what visitors should do

The screenshot is clear enough on the offer, even though it never says it in one sentence. It is a **one-person design and development studio** selling three things:

1. **Website design + build** — React/Next.js sites, landing pages, responsive interfaces.
2. **Product and dashboard UI** — flows, design systems, admin panels, SaaS screens.
3. **Brand, poster and campaign visuals** — delivered through the **Taqib Creative** identity.

**Who it is for:** founders, small teams, and event/brand owners who need a credible website and matching visuals, fast, and who would rather deal with one accountable person than brief an agency. The proof on the page is self-initiated work, not client logos, so the audience is realistically early-stage businesses and independent brands.

**The one main action:** start a project → a short enquiry. Everything else (work, process, FAQ) exists to remove doubt before that step. The secondary action is inspecting real work; there is no product demo to watch, so "Watch demo" would have been invented.

**What the screenshot does not tell us** (so it is not asserted anywhere): pricing, availability, location, client names, testimonials, conversion results, or response time beyond the stated one-business-day target.

### About the name

The original rebuild used **Qimeee** as a working studio title, with **Apdirahman (ApdowJr)** as the person and **Taqib Creative** as the print arm. That working title has been retired: the brand is now **Apdow Jr** everywhere — nav, page title, meta, hero, about, contact draft, and footer. Taqib Creative stays as the print/identity label on the poster work.

The rename is centralised, so it is a one-file edit:

```js
// src/data/site.js
export const site = { brand: 'apdow jr', studio: 'Apdow Jr', owner: 'Apdow Jr', /* … */ };
```

---

## 2. Audit: what was working against the visitor

| # | Area | What the screenshot does | Why it costs the visitor | What replaced it |
|---|---|---|---|---|
| 1 | Hero headline | "I'm **Apdirahman**" set at ~130px | Says who, not what. A first-time visitor has to scroll to learn the offer. | Outcome-led H1 with what the studio does. |
| 2 | Hero subline | "Full-Stack Developer & Visual Designer (ApdowJr)" | Repeats the eyebrow pill and the name; adds no new information. | One positioning sentence: offer, craft, and the outcome (speed, clarity, conversions). |
| 3 | Hero decoration | Portrait + 5 floating skill pills + rotating "HIRE ME" stamp + social rail + review card + pull quote | Eight elements compete around one portrait; pills overlap the image and each other; nothing is scannable. | One labelled device mock-up showing the work, plus a single identity row. |
| 4 | Hero proof | "Client Reviews ★★★★★ 5.0", "GitHub Active" | Unsupported claims. There is no source, count, or name; a fake-looking rating erodes trust. | Removed. Real, linkable work is the proof. |
| 5 | Calls to action | "Let's Talk" (nav), "View Portfolio", "Hire Me" | Three near-equal actions; visitors have to choose between synonyms. | One primary ("Start a project") repeated consistently, one secondary ("See selected work"). |
| 6 | Ticker | Rotated marquee of keywords, entering mid-word ("BOARD DESIGN") | Motion + clipped words read as a bug, not a message. | Static "Built and designed with" strip — information without animation. |
| 7 | Section heading | "How I Bring Ideas to Life" | Vague; does not say these are services or who they are for. | "Solutions built to grow your brand" + a sentence on approach. |
| 8 | Services | Five accordions, all but one collapsed; "View All Services" only expands them | 80% of the offer is hidden behind clicks, and the button label promises a page that does not exist. | Three always-visible cards: summary, four deliverables, "best for", example link. |
| 9 | Services taxonomy | Web dev, UI/UX, graphic design, dashboard design, branding | Five overlapping labels make the buyer guess which one they need. | Three clear jobs: UI/UX & web builds, brand systems, interactive/full-stack. |
| 10 | Work section | "Featured Projects", tabs for All / Code / Graphic Design | Tabs duplicate the nav and hide work; the label "Projects" is vague. | Two labelled subsections (builds, print) with no filter UI to learn. |
| 11 | Work cards | No imagery, star counts (1–2) as proof, "View on GitHub" as the primary action | Sends visitors off-site and makes small star counts the first impression. | Consistent project covers, plain-language descriptions, code + live demo where one exists. |
| 12 | Design gallery | White captions painted over the artwork; the caption on the light Xaasuus poster is effectively unreadable | Text disappears into the image; contrast changes per artwork. | Captions below each piece on a white card; consistent 4:5 frame; accessible lightbox. |
| 13 | About heading | "Who is Apdirahman?" overflows and is clipped at the right edge on desktop | Text running off-canvas reads as broken. | Clamped, balanced heading inside the grid; no absolutely-positioned text. |
| 14 | About stats | 24+ projects, 3+ years, 6 GitHub repos, animated counters | "6 repos" is a developer vanity metric next to client-relevant numbers; counters shift layout. | Two real numbers plus "1 person you talk to"; no counting animation. |
| 15 | Contact form | 11px uppercase labels, no helper text, no validation, no success state; "Send Message" implies a server | People cannot tell what is required or whether anything happened. | 16px labels, required note, inline errors with icons, focus on first error, explicit success panel. |
| 16 | Footer | Copyright + "Designed & built with React · Tailwind · Framer Motion" only | No navigation, no contact, no CV — a dead end at the end of a long page. | Four columns (Explore, Services, Contact, plus brand/email) and Back to top. |
| 17 | Theme | Moon icon toggles a half-finished dark theme | Two palettes means half the contrast values are untested. | One palette, contrast-checked; dark is used deliberately for the About and footer bands. |
| 18 | Social links | Icons point to linkedin.com, behance.net, dribbble.com root URLs | Dead-end links look careless and are not real profiles. | Only the verified GitHub profile; add real profiles when they exist. |
| 19 | Text sizes | 10–11px uppercase labels and 40% ink for supporting copy | Small, low-contrast text is hard to read, especially on phones. | 16–17px body, labels ≥13px, contrast checked (see §5). |

---

## 3. New page structure, section by section

Order follows the way a stranger decides: *what is this → what do I get → can you actually do it → how does it work → who are you → what does it cost → objections → next step.*

| # | Section | Purpose | Key copy | Action |
|---|---|---|---|---|
| 1 | Sticky nav | Orientation + persistent conversion path | Services · Work · Process · About · FAQ | **Start a project** |
| 2 | Hero | State the offer, audience, and next step in one screen | "Websites that look sharp, load fast, and turn visitors into enquiries." | Start a project / See selected work |
| 3 | Tools strip | Quick technical credibility without a marquee | "Built and designed with" + 7 tools | — |
| 4 | Services | Make the offer concrete and self-selecting | "Solutions built to grow your brand" | See web builds / design work / live builds |
| 5 | Selected work | Proof, with real artefacts | "Work you can open and click" | Live preview, View code, open artwork |
| 6 | Process | Remove fear of the unknown | "Four steps, no mystery" | — |
| 7 | About | Put a face and a working style behind the work | "One person, start to finish." | Work with me / Download CV |
| 7b | Testimonials | Third-party proof | Hidden until real quotes are supplied (`src/data/site.js`) | — |
| 8 | Engagements | Show project shapes before the pricing conversation | "Pick the shape of the project" | Request a quote |
| 9 | FAQ | Handle the four questions that block an enquiry | "Questions, answered" | Ask a question |
| 10 | Contact | Convert, with a form that explains itself | "Tell me what you're building." | Send project details |
| 11 | Footer | Navigation, contact, housekeeping | — | Back to top |

**Deliberately missing sections**

- **Testimonials:** real quotes, names, or companies do not exist in the source material, so the section is built but hidden rather than faked. Add `{ quote, name, role }` entries to `testimonials` in `src/data/site.js` and it appears between About and Engagements.
- **Pricing:** no prices exist. Engagement shapes are shown instead, with timelines explicitly marked as placeholders.
- **"Watch demo":** there is no product to demo; the secondary action is the work itself.

---

## 4. Copy deck

| Element | Before | After |
|---|---|---|
| H1 | I'm Apdirahman | Websites that look sharp, load fast, and turn visitors into enquiries. |
| Hero support | Full-Stack Developer & Visual Designer (ApdowJr) | Modern web development, UI/UX design, and visual identity crafted by Apdow Jr — built for speed, clarity, and real business conversions. |
| Primary CTA | Hire Me / Let's Talk / View Portfolio | Start a project |
| Secondary CTA | — | See selected work |
| Services heading | How I Bring Ideas to Life | Solutions built to grow your brand |
| Services intro | *(none)* | Clean engineering and intentional design, tailored to your goals. |
| Work heading | Featured Projects | Work you can open and click |
| Work intro | Live repositories from github.com/ApdowJr plus a curated wall of graphic design from Taqib Creative. | Selected web builds, UI systems, and visual identity pieces — each with clear scope and execution. |
| About heading | Who is Apdirahman? | One person, start to finish. |
| Process | *(none)* | Four steps, no mystery. You always know what is happening, what comes next, and what it costs. |
| Engagements | *(none)* | Pick the shape of the project |
| FAQ | *(none)* | Questions, answered |
| Contact heading | Let's build something bold. | Tell me what you're building. |
| Form CTA | Send Message | Send project details |
| Form note | *(none)* | This opens your email app with the details filled in — nothing is sent automatically. |
| Footer | Copyright line only | Brand, email, Explore, Services, Contact, Back to top |

Full final copy lives next to the markup so it can be edited in place; shared strings (email, nav, project types, timelines) live in `src/data/site.js`.

---

## 5. Visual design system

The brand direction is kept: cream paper, black ink, purple accent, amber as the Taqib Creative/attention accent, Plus Jakarta Sans section titles. The hero headline uses Plus Jakarta Sans — see §11 for the measurement behind that switch.

### Colour tokens and measured contrast

| Token | Value | Used for | Contrast |
|---|---|---|---|
| Ink | `#121212` | Headings, body on cream | 17.5:1 on cream |
| Ink muted | `#5C5650` | Secondary copy | 6.76:1 on cream |
| Brand 600 | `#6D28D9` | Links, small labels, primary buttons | 6.64:1 on cream · white on it 7.1:1 |
| Brand 500 | `#8B5CF6` | Decorative fills only | 3.95:1 on cream — not used for small text |
| Night | `#0C0C0E` | About + footer bands | white 19.5:1, body text 11.35:1 |
| Brand 300 | `#C4B0FF` | Links/accents on dark | 10.24:1 on night |
| Amber | `#F59E0B` | Eyebrows on dark | 7.6:1 on night |
| Red 700 | `#B91C1C` | Form errors | 6.47:1 on white |

The previous accent purple `#8B5CF6` measured **3.95:1** on cream — fine for large display type, below AA for the 12px purple eyebrows used throughout. All small purple text now uses `#6D28D9`.

### Typography

- **Hero H1:** Plus Jakarta Sans 800, `clamp(2.125rem, 1.06rem + 2.7vw, 3.5rem)`, line-height 1.1, tracking −0.025em, `text-wrap: balance`, max-width 34rem.
- **Section titles (H2):** Plus Jakarta Sans 800, `clamp(1.75rem, 1rem + 2.1vw, 2.5rem)`, line-height 1.12, tracking −0.02em.
- **Card/sub-section titles (H3):** Plus Jakarta Sans 800 at 22–24px.
- **Body:** Inter, 17px base on cream sections, 16px inside cards, line-height 1.6–1.7.
- **Labels/eyebrows:** 13px, 0.16em tracking, uppercase — never below 12px for meaningful text.
- No text under 12px except decorative mock-up chrome; the previous 10–11px labels are gone.

### Components and spacing

- 4px spacing base; section padding 64 / 80 / 96px (mobile / tablet / desktop); container max 1152px with 20/32px gutters.
- Radius scale: 24px cards, 32px feature panels, 16px inputs, pills for buttons and chips. Previously 2rem, 2.5rem, 2.6rem, 3rem were mixed within one screen.
- Buttons: 48px minimum height (44px small), one primary (purple) and one secondary (2px ink outline) style; hover, active, and 3px focus ring defined once in `index.css`.
- Cards: white surface, 1px `ink/10` border, shared hover lift; the same card skin is used for services, work, engagements, and FAQ.

### Imagery

- Only real assets: the portrait, six poster pieces, and a clearly labelled **"Sample layout — not a client site"** browser mock-up.
- Source artwork recompressed to WebP at 800w/1200w with `srcset` + `sizes`; originals (≈2.1 MB of JPG) removed. Below-the-fold images lazy-load; the hero image is small and eager.
- No fake app screenshots: code projects get typographic covers instead, so nothing implies a UI that does not exist.

### Motion

- Removed: marquee, rotating stamp, magnetic buttons, tilt cards, animated counters, pulsing dots, bouncing scroll cue — and the animation library that drove them.
- Kept: one 500ms fade-and-rise on mount, hover colour/lift, chevron rotation. The reveal is a CSS keyframe animation (`Reveal.jsx`, staggered ≤160ms). It runs on mount rather than on scroll, so a section can never be captured or printed blank; everything collapses to instant under `prefers-reduced-motion`.

---

## 6. Responsive layout

Mobile-first, breakpoints at 640 / 768 / 1024px.

| Area | Phone (<640) | Tablet (640–1023) | Desktop (≥1024) |
|---|---|---|---|
| Nav | Wordmark + compact "Start" pill + 44px menu button; full-screen-width dropdown panel with all links, CTA, email; Escape and link click close it, scroll locks, focus returns to the trigger | Same; inline CTA appears from 640 | Inline links + "Start a project" pill |
| Hero | One column: headline (34px) → support (17px) → full-width stacked CTAs → assurances → mock-up → identity row. No absolute-positioned floating labels | Two CTAs inline; headline 34–38px | Two equal columns, copy left, mock-up right (max 520px); headline 44–56px |
| Tools | Wrapping two-line list | Single row, wrapping | Single row |
| Services | Stacked cards | 3 columns from 768 | 3 columns |
| Work | Builds stacked; gallery 2-up with 13px captions so six pieces stay scannable | Builds 3 columns; gallery 2-up | Gallery 3-up, builds 3-up |
| Process | Vertical list with number on the rule | 2 × 2 | 4 across, connected by the top rule |
| About | Portrait first (4:5), then copy, facts in 3 columns from 640 | Two columns from 1024 | Portrait 40% / copy 60% |
| Engagements | Stacked, featured card keeps its purple border | Stacked | 3 columns |
| FAQ | Heading, CTA, then single accordion column | Same | 2-column split: intro left, accordion right |
| Contact | Heading, next steps, contact methods, then form; inputs full width | Form fields 2-up | 2-column split |
| Footer | Brand block then stacked link groups | 2 columns | 4 columns + legal row |

**Phone-specific safeguards**

- `overflow-x: clip` on the body; no viewport-width absolute elements; long email strings use `break-all`.
- Every interactive element is at least 44×44px; no hover-only affordances (the gallery's expand icon is always visible).
- Body text 16–17px; no fixed-height text boxes; headings use `clamp()` so nothing collides between 320px and 1440px.
- Gallery captions move below the artwork, so no text sits on unpredictable image contrast.

---

## 7. Accessibility and interaction detail

- **Structure:** skip link → `header` → `main` → `footer`; one `h1`; section `h2`s with `aria-labelledby`; card titles `h3`/`h4` with no skipped levels; no duplicate IDs.
- **Keyboard:** visible 3px focus ring with offset everywhere (light ring on dark surfaces); mobile menu closes on Escape and restores focus; lightbox traps Tab, supports ←/→/Escape, announces "1 of 6", and returns focus to the artwork button.
- **Forms:** visible labels tied with `for`/`id`; `required` + a visible required note; errors are text + icon + red border (not colour alone), linked via `aria-describedby` and `aria-invalid`; the first invalid field is focused; a count is announced through `aria-live`; the success state explains that nothing was sent and offers a copy-draft fallback.
- **No colour-only meaning:** chevrons show open/closed FAQ state, icons label errors and success, "You leave with" is written out rather than implied by colour.
- **Reduced motion:** reveals become instant, hover transitions are neutralised, no autoplaying ticker exists.
- **Images:** descriptive alt text on artwork; decorative mock-ups and avatars are `aria-hidden` or `alt=""`.
- **Contrast:** all text combinations measured (table in §5); decorative purple at 3.95:1 is never used for small text.

---

## 8. Assumptions and placeholders

| Item | Status | Where it shows |
|---|---|---|
| Brand wordmark | **Resolved** — Apdow Jr; the earlier Qimeee working title is retired | Nav, title, footer; `site.brand` |
| Offer / audience | **Inferred** from the screenshot's services and copy | Hero, Services |
| "24+ projects", "3+ years", "1 day reply" | **Carried over from the existing site and the owner's brief, not independently verified** | Hero trust bar; About |
| "Replies within one business day" | Carried over from the existing copy ("usually reply within a day") | Hero, FAQ, Contact |
| Engagement timelines (1–2, 3–4 weeks, ongoing) | **Placeholder, labelled on the page** | Engagements section + visible placeholder note |
| Payment terms FAQ | **Placeholder policy** — phrased as "confirmed in your quote", confirm before publishing | FAQ |
| Testimonials / client logos | **Hidden, not invented** — the section renders only when real quotes are added to `testimonials` in `src/data/site.js` | Testimonials (currently not in DOM) |
| Live demo for tflash-pro | Taken from the repo's GitHub homepage field (`tfalsh-pro.vercel.app`); looks like a typo but is the owner's own link — verify | Work card |
| Contact email `hello@jrgraphics.design` | Carried over from the existing site | Nav menu, contact, footer, mailto |
| Portrait, posters | Existing brand assets; the portrait is a stylised illustration | Hero, About, gallery |
| Hero browser mock-up | **Sample layout, labelled as such** | Hero visual |
| MideSync build | Supplied by the owner; **no public repository or deployment on the GitHub account** | Work card (links to the contact form instead) |
| Muke E / tflash-pro links | GitHub homepage fields; `tflash-pro` points at `tfalsh-pro.vercel.app` (owner's own spelling) | Work cards |
| Budget bands (<$1k … $6k+) | **Form options, not published pricing** — adjust in `src/data/site.js` | Contact form |
| "Real business conversions" | Owner-supplied positioning line, not a measured result | Hero support line |
| Dark-mode toggle | **Removed** to guarantee one contrast-checked palette | Global |
| Social profiles | Removed generic LinkedIn/Behance/Dribbble/X links; GitHub kept | Contact, footer |
| Pricing, availability, location, client names | **Unknown — not stated anywhere** | — |

---

## 9. Implementation notes

```
src/
  App.jsx                     page order + skip link + reduced-motion provider
  data/site.js                brand, nav, email, project types, timelines
  index.css                   tokens, type scale, buttons, cards, form styles, focus, motion
  components/
    Navbar.jsx                sticky pill nav, accessible mobile menu
    Hero.jsx                  headline, CTAs, labelled sample mock-up
    Tools.jsx                 static stack strip
    Services.jsx              three offer cards
    Work.jsx                  builds + print gallery, lightbox state
    Process.jsx               four-step timeline
    About.jsx                 dark identity section
    Engagements.jsx           three project shapes + placeholder note
    FAQ.jsx                   single-open accordion with regions
    Contact.jsx               validated form, success state, alternative contact
    Footer.jsx                four-column footer
    ui/Reveal.jsx             mount-only CSS reveal, reduced-motion aware
    ui/SectionHeading.jsx     shared eyebrow/title/intro/action
    ui/Lightbox.jsx           focus-managed image dialog
```

- **Build:** `npm run build` passes; `npm run lint` reports 0 warnings. JS ≈ 86 kB gzip (React + icons) — the animation dependency was removed, so the page has no client-side animation library.
- **Stack after the rebuild:** React 19 + Vite + Tailwind; Framer Motion is no longer a dependency.
- **Data:** the old client-side GitHub fetch was removed in favour of curated cards. That removes a third-party request, a layout shift, rate-limit failures, and a privacy leak; re-add the fetch if you want live star counts, but keep the fallback.
- **Content editing:** copy is colocated with each section; shared strings in `src/data/site.js`.
- **Theme restore:** if dark mode is needed later, add the tokens as CSS variables first, then a single toggle — avoid duplicating Tailwind colour classes per section, which is what made the old theme inconsistent.
- **Reusable primitives:** `Reveal`, `SectionHeading`, `Lightbox`, and the `.btn` / `.card` / `.field` component classes are the only repeated patterns; there is no one-off styling for the same job in two places.

---

## 10. First-time visitor review

**At 5 seconds:** the nav says what the studio is called; the H1 says what it produces; the supporting line says who makes it and who it is for; the primary button is unambiguous; the mock-up is labelled as a sample rather than passed off as client work.

**At 30 seconds:** the visitor can see three services with deliverables, then real projects they can open, then a four-step process with what each step produces. Nothing requires a click to understand.

**Before converting:** About answers "who am I hiring", Engagements answers "what shape is this and when", FAQ answers copy, timeline, time zones, scope, support, and payment. The form explains exactly what will happen and never claims a message was sent when it only opened an email draft.

**Remaining risks / what would make it stronger**

1. **Real project screenshots.** Typographic covers are honest but less persuasive than actual UI. Two or three screens per project would lift the work section most.
2. **Two or three real testimonials** with names and roles — the highest-leverage addition, currently impossible without inventing them.
3. **Confirm the numbers** (24+ projects, 3+ years) and the demo URL, or remove them.
4. **A real form endpoint** (Supabase/Vercel function) so submissions do not depend on the visitor's mail client; the success state is ready to be swapped for a server response.
5. **Decide on pricing.** Even "projects start at X" would remove a whole round of hesitation.
6. **Real social profiles** once they exist; dead links are worse than none.

---

## 11. Refinement pass — hero typography and page rhythm

> Copy in this section is from the pre-rebrand pass; §12 supersedes the wording. The type measurements still apply.

A second review focused on one complaint: the hero headline dominated the screen, ran to 7–8 short lines, and the page below it had loose spacing. The screenshot supplied with that review is of the **old** live site (`https://apdowjr.vercel.app/`), not this rebuild; the problems were reproduced on the rebuild and fixed in place, without changing palette, nav, section order, or copy meaning.

### Why the headline needed more than a smaller font

Plus Jakarta Sans ExtraBold is a very wide display face — about **0.955em per character**, measured from the font binary, versus **0.58em** for Plus Jakarta Sans ExtraBold (≈1.65× wider). A sentence-length H1 therefore cannot fit a two-column hero at a display size:

| Face @ size | Column | Result |
|---|---|---|
| Plus Jakarta Sans 800 @ 66px (before) | ~530px | 7–8 lines, one or two words each |
| Plus Jakarta Sans 800 @ 56px | 544px | 5–6 lines (still "Websites" alone on line 1) |
| Jakarta 800 @ 56px (after) | 544px | 4 balanced lines |

So the H1 now uses the heading family, which is already in the brand system, while Plus Jakarta Sans stays the voice for section titles and the wordmark.

### Hero type scale (measured line counts)

- H1: `clamp(2.125rem, 1.06rem + 2.7vw, 3.5rem)` — 65.6px → **55.8px at 1440 (−15%)**, 44.6px at 1024, 34px on phones (32px below 360px).
- Line height 1.04 → **1.1**, tracking −0.03em → **−0.025em**, max-width 34rem, `text-wrap: balance`.
- Resulting breaks: 1440/1280/1152/1024 and 390/360/320 → **4 even lines** ("Websites that look / sharp, load fast, / and turn visitors / into enquiries."); 1023–640 → 3 lines. No single-word lines at any width.
- The final word "enquiries." carries the purple accent, so the hero keeps brand colour without the old giant name.
- Lead: 19px desktop / 17px phone, line-height 1.65, width 34rem — four lines at desktop instead of six, and never smaller than 17px next to the 34px phone headline.
- Supporting copy trimmed by two clauses for rhythm ("…create the brand visuals — one person, start to launch, for founders and small teams."); meaning, stack, and audience unchanged.

### Layout and rhythm

- Hero: two equal columns (was 1.02/0.98), 48px gap, mock-up max 520px (was 540) and slightly taller; top/bottom padding 128/80px at desktop (was 160/96).
- Section rhythm: 96px desktop (was 112), so consecutive sections stop feeling like separate pages.
- H2 capped at 40px (was 41.6) and the two headings that wrapped badly were tightened: About → "One person, start to finish." (was 4–5 lines ending in "person." at 1024), FAQ → "Questions, answered" (was 3 lines ending in "ask first").
- Gallery sub-heading now uses the H3 scale, matching the "Web & product builds" sub-heading on the same section; supporting copy aligned to the same 16px baseline.
- Mobile nav now shows a compact "Start" pill next to the menu button, so the primary action is reachable before opening the menu.

### Anything that is still a judgement call

- **Hero face:** if Plus Jakarta Sans must remain the hero voice, the only honest options are a much shorter headline or a 5–6 line stack at ≥56px. The copy is the client's, so the face changed instead of the message.
- **Section-title width:** SectionHeading caps the title block at 42rem so the action button can sit beside it; that is why several H2s are two lines at desktop rather than one.
- **No screenshots:** the sandbox has no headless browser, so line counts and widths above come from the real font binaries (fontkit) and the CSS clamps, not from a rendered capture. A quick look at 1440, 1024, 768, and 390 is still worth doing on a real device.

---

## 12. Positioning update — Apdow Jr (this revision)

A full copy and positioning pass from the owner, replacing the Qimeee working title and widening the offer from "website design" to design + engineering + brand systems.

### What changed

- **Brand:** Qimeee → **Apdow Jr** across `site.brand`, nav, footer, page title, meta/OG tags, hero identity row, About, contact draft, and the photo alt text. Taqib Creative stays as the print/identity label. The wordmark is longer, so the phone nav uses a compact text-only "Start" pill and the hero graphic stays below it.
- **Hero:** the support line is now "Modern web development, UI/UX design, and visual identity crafted by Apdow Jr — built for speed, clarity, and real business conversions." The three assurances were replaced by a **trust bar** (24+ projects, 3+ years, typical 1-day reply).
- **Services:** re-headed "Solutions built to grow your brand" and re-cut into **UI/UX & web builds**, **Brand identity & visual systems**, and **Interactive & full-stack workflows**, each with three concrete deliverables.
- **Work:** three builds — **MideSync** (product UI/UX & front-end architecture), **Muke E** (dark-mode web experience), **tflash-pro** (creative studio/portfolio system) — each with a visible **Role** line. Live preview and code buttons appear only where a real URL exists; MideSync links to the contact form instead.
- **Process / Engagements / About / FAQ:** rewritten to match the wider offer. About now leads with "One person, start to finish" and three working principles instead of the old stat cards. FAQ is the owner's four pre-sales questions.
- **Contact:** project type is now a set of **radio chips** (real inputs, keyboard accessible), a **budget** select was added, and the project-details placeholder changes with the selected scope. Budget is included in the email draft.
- **Tools strip:** Supabase and Figma added.
- **Testimonials:** the section and card design exist, wired to `testimonials` in `src/data/site.js`. It renders nothing while the array is empty — no invented names, roles, or results.

### Still open (needs owner input)

1. **Real testimonials.** Two or three short quotes with a name and role. Nothing will render until they are added.
2. **Case-study detail.** "Problem → Solution → Outcome" needs real outcomes. The cards currently carry scope, role, and a truthful description; a `cases/` route could be added once the copy exists.
3. **MideSync link.** No public repo or deployment is linked on the GitHub account; add a URL if one exists.
4. **Confirm the trust-bar numbers** (24+, 3+, 1-day reply) before publishing.
5. **Budget bands** in the contact form are placeholders, not pricing.
6. **Poster titles** were left as they are on the artwork (e.g. "Xaasuus — Typographic Print"); the brief's "Aasuu" looks like a variant spelling.

### Verification

`npm run lint` 0 warnings/0 errors; `npm run build` green; server-side render of the full page checked for missing copy or runtime errors; no `fixed` element other than the nav, skip link, and image lightbox, so nothing floats over the contact form or footer.

---

## 13. Current implementation — December 2026

The live page is no longer the Tailwind rebuild described above. It keeps the
same brand palette and conversion structure but uses a custom CSS system and a
smaller set of focused components. This section replaces §9 as the file map.

### Page order

1. `SiteHeader` — sticky pill nav, desktop links, LinkedIn, persistent CTA, and
   a disclosure-style mobile menu with scroll lock, Escape handling, outside
   click dismissal, and focus restoration to the toggle.
2. Hero — availability row, outcome-led H1, primary/secondary actions, trust
   stats, and the `StudioShowcase` tabbed project switcher.
3. Capabilities marquee — duplicated track for a seamless loop; pauses on
   hover, on keyboard focus, and for `prefers-reduced-motion` users.
4. Selected work — MideSync, Muke E, Apex Trail, and Taqib Creative cards,
   followed by the filterable `TaqibArchive` gallery and native `<dialog>`
   lightbox.
5. About — dark section with portrait, positioning copy, stats, CV/LinkedIn
   actions, and a signature that draws in when scrolled into view.
6. Services — three offer cards with "best for" labels and deliverables.
7. Process — four steps, timelines, and handover deliverables.
8. Contact — copy/copy-email panel plus the validated enquiry form. A valid
   submission opens a prefilled `mailto:` draft and shows an honest success
   state with a clipboard fallback.
9. Footer — wordmark, GitHub, LinkedIn, email, and back-to-top outside `<main>`.

### Active files

| File | Role |
| --- | --- |
| `src/App.jsx` | Page composition, project/service/process data |
| `src/components/SiteHeader.jsx` | Navigation and mobile menu behaviour |
| `src/components/StudioShowcase.jsx` | Hero tabs with arrow/Home/End keys |
| `src/components/MideDashboard.jsx` | Decorative MideSync dashboard artwork |
| `src/components/TaqibArchive.jsx` | Archive data, filters, preview, lightbox |
| `src/components/StudioAbout.jsx` | About section and reveal-on-scroll signature |
| `src/components/ContactSection.jsx` | Contact copy and copy-email action |
| `src/components/ContactForm.jsx` | Validation, error focus, mailto draft, success state |
| `src/components/Wordmark.jsx` | Shared wordmark link |
| `src/data/site.js` | Brand, email, GitHub, LinkedIn, CV, form options |
| `src/index.css` | Design system, polish pass, responsive and motion rules |
| `scripts/prerender.js` | Server-renders `App` into `dist/index.html` |
| `vercel.json` | Security headers and CSP |
| `public/robots.txt`, `public/sitemap.xml` | Crawler metadata |

The older components under `src/components/` (`Navbar`, `Hero`, `Tools`,
`Services`, `Work`, `Process`, `About`, `Engagements`, `FAQ`, `Contact`,
`Footer`, `Testimonials`, and `ui/*`) are not imported by the live page. They
remain in the repository for reference and should not be treated as current UI.
Removing them is a separate cleanup that needs owner approval.

### Accessibility and resilience

- One H1; skip link targets `<main id="main" tabIndex="-1">`; focus styles use
  a light-on-dark and dark-on-light token.
- Mobile menu uses `inert` and `aria-hidden` while closed; body scroll is
  locked only while it is open.
- Hero tabs implement the ARIA tabs pattern with a roving `tabIndex`.
- Archive filters expose `aria-pressed`; result counts are announced in a live
  region; the lightbox returns focus to the card that opened it.
- Form errors are linked with `aria-describedby`, the first invalid field is
  focused, and success/failure messages are announced.
- Motion is reduced globally under `prefers-reduced-motion`, including the
  marquee, signature, and decorative hover transforms.
- All runtime images are local WebP files; external links use
  `rel="noopener noreferrer"`. The contact form never claims a message was
  sent, because it only opens the visitor's mail client.

### Checks run

- `./node_modules/.bin/oxlint src scripts vite.config.js` — exit 0, no findings.
- `node ./node_modules/vite/bin/vite.js build` — exit 0; 2,221 modules;
  `index.html` 3.84 kB, CSS 52.14 kB (11.82 kB gzip), JS 276.89 kB (84.86 kB
  gzip).
- `node scripts/prerender.js` — exit 0; `dist/index.html` contains the full
  prerendered page and no duplicate IDs.
- No automated browser or unit test suite is configured, so hydration,
  responsive layouts, and clipboard/mail-client behaviour still need a manual
  pass in a real browser.

### Still open

1. Real, attributable testimonials (none are invented today).
2. A real form endpoint if submissions should not depend on the visitor's mail
   client.
3. Confirm the 24+ / 3+ / under-24h figures before publishing.
4. Real project screenshots or case studies to strengthen the work section.
5. Decide whether the unused Tailwind-era components and their dependencies
   should be removed.
