# Valtech Front-End Code Challenge

A Next.js 14 application built for the Valtech front-end technical challenge, faithfully reproducing the provided Figma wireframes with clean, accessible, and responsive code.

---

## Tech Stack

| Layer | Choice |
|---|---|
| Framework | **Next.js 14** (App Router, SSR/SSG) |
| Language | **TypeScript** |
| Styling | **CSS Modules** (scoped, no runtime cost) |
| Font | **Inter** via `next/font/google` |
| Linting | **ESLint** (eslint-config-next) |
| Data | Mocked static data (`data/mockData.ts`) |

---

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

```bash
# Production build
npm run build
npm start

# Lint
npm run lint
```

---

## Pages

| Route | Description |
|---|---|
| `/` | Main / Index page — Hero banner + card grid of 6 locations |
| `/[id]` | Detail page — Article layout with image slider |

All detail pages are **statically pre-rendered** at build time via `generateStaticParams`.

---

## Project Structure

```
valtech-challenge/
├── app/
│   ├── layout.tsx           # Root layout (Header + Footer)
│   ├── page.tsx             # Index page
│   ├── globals.css          # Global styles & CSS variables
│   └── [id]/
│       ├── page.tsx         # Dynamic detail page
│       └── page.module.css
├── components/
│   ├── Header/              # Sticky header with Valtech logo
│   ├── Footer/              # Dark footer with tagline
│   ├── Banner/              # Hero banner (split layout)
│   ├── Card/                # Location card with hover reveal
│   ├── CardGrid/            # Responsive 3-column card grid
│   └── ImageSlider/         # Client-side image carousel
├── data/
│   └── mockData.ts          # Typed mock data (6 locations)
├── next.config.mjs
├── tsconfig.json
└── .eslintrc.json
```

---

## Design Decisions

- **CSS Custom Properties** define the brand colour palette and spacing scale (from the Figma design tokens: `#171717`, `#4C4D49`, `#F3F2EF`).
- **CSS Modules** keep styles scoped without adding runtime overhead.
- **Card hover state** progressively reveals the description and "Explore More" CTA using a smooth `max-height` + `opacity` CSS transition.
- **ImageSlider** is a `"use client"` component (the only one requiring browser state); all other components are React Server Components.
- **Static generation** — all 6 detail pages are pre-rendered at build time for fast page loads and good SEO.
- **Accessibility** — semantic HTML (`<header>`, `<main>`, `<article>`, `<footer>`, `<nav>`, `<figure>`, `<figcaption>`), ARIA labels, visible `:focus-visible` rings, `aria-live` on the slider caption, and sufficient colour contrast throughout.
- **Responsiveness** — fluid grid (3 → 2 → 1 columns), fluid typography via `clamp()`, and mobile-first layout adjustments.

---

## Design Assets

Colours (from the provided style guide):

| Token | Value |
|---|---|
| Dark | `#171717` |
| Gray Dark | `#4C4D49` |
| Cream | `#F3F2EF` |

Image placeholders use CSS background colours to replicate wireframe grey boxes.
