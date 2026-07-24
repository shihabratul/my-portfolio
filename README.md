# Shihab Sharar Ratul — Google Ads Portfolio

A modern, fast, fully responsive portfolio site rebuilt from a Notion export,
built with **Next.js 14 (App Router)** and **Tailwind CSS**, statically
exported so it can be deployed anywhere — Netlify, Vercel, or any static host.

## What's included

- Full homepage: Hero, Proven Results, Featured Projects, Core Services,
  Work Process, Recommendations (testimonials), and a closing CTA.
- 4 dedicated case study pages (`/case-studies/[slug]`) with full metrics,
  strategy breakdowns, and results — with prev/next navigation between them.
- 3 dedicated testimonial pages (`/testimonials/[slug]`).
- SEO: per-page metadata, Open Graph tags, `sitemap.xml`, `robots.txt`.
- Scroll-triggered fade-up animations (no heavy animation library — a small
  IntersectionObserver-based `Reveal` component keeps things fast).
- Mobile-first responsive layout, dark premium theme, custom design tokens.

## Content & asset audit

Every page, image, and link from the original Notion export was located and
migrated. Nothing was missing. For reference, here's where each original
asset landed:

| Original file | Used as |
|---|---|
| `ChatGPT_Image_..._05_29_20_PM.png` | `public/images/hero.png` — hero illustration |
| `d39101b6-....png` | `public/images/project-apex.png` — Project 01 thumbnail |
| `1.jpg` | `public/images/project-pest.jpg` — Project 02 thumbnail |
| `827a9276-....png` | `public/images/project-roofing.png` — Project 03 thumbnail |
| `3067d1f6-....png` | `public/images/project-cleaning.png` — Project 04 thumbnail |
| `15826faf-....png` | `public/images/project-extra.png` — spare dashboard asset (not currently placed on a page; free to use in a future gallery) |
| `.../Read Full Case Study →/1.jfif` | `public/images/case-apex-detail.jpg` — case study 01 detail image |
| `.../3a6c-0d06/a276b672-....png` | `public/images/case-pest-detail.png` — case study 02 detail image |
| `.../3a7c-17a7/752e2465-....png` | `public/images/case-roofing-detail.png` — case study 03 detail image |
| `.../3a7c-6d9f/4.jfif` | `public/images/case-cleaning-detail.jpg` — case study 04 detail image |

The `Feedback ....csv` file's contents (name/company/role) were merged into
`data/site.js` under `testimonials`.

One small content fix: the original roofing case study listed the date
range as "July 1 – **Agust** 31, 2026" — corrected to "August" as an
obvious typo. No other wording was changed.

## Getting started locally

```bash
npm install
npm run dev
```

Visit `http://localhost:3000`.

## Building for production

```bash
npm run build
```

This generates a fully static site in the `out/` folder (via
`output: 'export'` in `next.config.js`) — no Node server required to host it.

## Deploying to Netlify

**Option A — Netlify CLI**
```bash
npm install -g netlify-cli
netlify deploy --prod
```

**Option B — Git-based deploy**
1. Push this project to a GitHub/GitLab/Bitbucket repo.
2. In Netlify: "Add new site" → "Import an existing project" → pick the repo.
3. Build settings are already configured via `netlify.toml`:
   - Build command: `npm run build`
   - Publish directory: `out`
4. Deploy.

**Option C — Drag and drop**
Run `npm run build` locally, then drag the generated `out/` folder into
Netlify's "Deploys" page for the site.

## Editing content

All text content (bio, results, project case studies, services, process
steps, testimonials) lives in one place: `data/site.js`. Update the values
there and every page that uses them updates automatically — no need to hunt
through components.

To swap an image, replace the file in `public/images/` (keep the same
filename) or update the path in `data/site.js`.

## Tech stack

- Next.js 14 (App Router, static export)
- Tailwind CSS 3
- next/font (Sora for display type, Inter for body copy)
- Zero external animation/UI libraries — kept deliberately lean for speed
