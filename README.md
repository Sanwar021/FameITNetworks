# Fame IT Networks — Multi-Page Website

A 7-page React + TypeScript + Tailwind CSS website for Fame IT Networks, built from the
original Figma export and restructured into individual routed pages with full animations.

## Pages

| Nav Label | Route          | Contents                                                        |
|-----------|----------------|-------------------------------------------------------------------|
| Home      | `/`            | Hero, feature highlights, free-assessment call-to-action          |
| Services  | `/services`    | Core services (Managed IT, Structured Cabling, CCTV)               |
| Projects  | `/projects`    | Featured projects, before/after project patterns                  |
| About     | `/about`       | Global presence (USA + Bangladesh), who we support, quick facts   |
| Standards | `/standards`   | Certifications & industry standards                                |
| Why Us    | `/why-us`      | What you get, FAQ                                                  |
| Contact   | `/contact`     | Contact form, service areas                                        |

## Tech Stack

- **React 18 + TypeScript**
- **Vite 6** — build tool / dev server
- **Tailwind CSS v4** — styling, via `@tailwindcss/vite`
- **React Router v6** — page routing with animated transitions
- **Framer Motion** — scroll-reveal and page-transition animations
- **lucide-react** — icon set

## Running Locally

1. **Install Node.js 18+** if you don't already have it (Node 20/22 recommended).

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the dev server:**
   ```bash
   npm run dev
   ```
   Then open the URL it prints — usually **http://localhost:5173**

4. **Production build** (optional, to test the optimized output):
   ```bash
   npm run build
   npm run preview
   ```

## Project Structure

```
src/
  components/
    Header.tsx          Sticky nav bar (matches the 7-item menu spec)
    Footer.tsx           Site-wide footer
    PageHero.tsx          Reusable gradient banner used on interior pages
    PageTransition.tsx     Fade/slide wrapper for route transitions
    ScrollReveal.tsx       Scroll-triggered reveal + stagger animation helpers
    ScrollToTop.tsx        Resets scroll position on navigation
    sections/             One component per content block (Hero, CoreServices,
                          FeaturedProjects, FAQ, ContactForm, etc.) — all original
                          copy preserved exactly from the source design.
  pages/                  One file per route, composing the relevant sections
  lib/data.ts             All site copy/content in one place
  App.tsx                 Route table
  main.tsx                Entry point
```

## Notes

- All original text content, contact details, service lists, FAQ answers, and stats
  were carried over unchanged from the source Figma export — only the layout was
  restructured from a single scrolling page into seven routed pages.
- The nav bar's color, spacing, and item order match the supplied screenshot exactly.
- Fonts (Inter + Poppins) load from Google Fonts via `index.html`; an internet
  connection is needed the first time the page loads for them to display (the site
  falls back to system fonts otherwise).
- Verified with `tsc -b` (zero type errors), `vite build` (clean production build),
  and a full render pass of all 7 pages + the 404 fallback (zero console
  errors/warnings).
