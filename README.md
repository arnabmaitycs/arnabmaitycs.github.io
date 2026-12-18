# Arnab Maity · Portfolio

Personal site built with Next.js (App Router, TypeScript). It exports to plain static files, so it can be hosted anywhere.

## Run locally

```powershell
npm install
npm run dev        # http://localhost:3000
```

## Build

```powershell
npm run build      # writes the finished site to out/
```

Upload the contents of `out/` to any static host (GitHub Pages, Netlify, Vercel, Cloudflare Pages).
Set `NEXT_PUBLIC_SITE_URL` to the site's public address before building so social previews link correctly
(it defaults to `https://arnabmaitycs.github.io`).

## Editing content

All text lives in [`src/content/site.ts`](src/content/site.ts): profile, publication, roles, projects, skills, education.
Add a project by adding an entry to the `projects` array. The photo and CV are in `public/`.

| Path | What it is |
| --- | --- |
| `src/app/page.tsx` | Page layout |
| `src/app/globals.css` | All styles. Navy ground; orange only marks what a system detected, plus hover and focus |
| `src/lib/print.ts` | Generates the synthetic fingerprint and its minutiae (seeded, so it is the same every build) |
| `src/components/PrintLoupe.tsx` | Hero fingerprint with the magnifier that reveals minutiae |
| `src/components/Ridges.tsx` | Static fingerprint used as a project illustration |
| `src/components/Figures.tsx` | The illustration beside each project |
| `src/components/TopBar.tsx` | Sticky header with active-section highlight |
| `static-version/` | The first (editorial) design as a single HTML file, kept for reference |
