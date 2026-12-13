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
| `src/app/globals.css` | All styles: palette (forest green, orange, mint, cream), type, layout, motion |
| `src/components/Ridges.tsx` | Fingerprint ridge pattern used in the research panel and a project card (generated at build time) |
| `src/components/Figures.tsx` | Research pipeline and the illustration on each project card |
| `src/components/TopBar.tsx` | Sticky header with active-section highlight |
| `static-version/` | The first (editorial) design as a single HTML file, kept for reference |
