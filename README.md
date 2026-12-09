# Maruf Hossain: portfolio

Animated, bilingual (English / Deutsch) portfolio built with Next.js (App Router, static export) and [motion](https://motion.dev).

Live: https://marufalaslam.github.io/

## Develop

```bash
npm install
npm run dev        # http://localhost:3000 (redirects to /en or /de)
```

## Build

```bash
npm run build      # static site written to ./out
```

## Content

All text lives in `dictionaries/en.ts` and `dictionaries/de.ts`. Keep both files in the same shape (`dictionaries/types.ts` enforces it).

## Deploy

`.github/workflows/deploy.yml` builds and publishes `out/` to GitHub Pages on every push to `main`.
One-time setup: repo **Settings → Pages → Build and deployment → Source: GitHub Actions**.
