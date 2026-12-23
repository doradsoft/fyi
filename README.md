# fyi

Personal site for **Dorad Levinshtein**, built with [Vite](https://vite.dev/), [React 19](https://react.dev/), and static site generation (SSG) for fast load times, SEO, and Answer Engine Optimization (AEO).

## Features

- **SSG prerendering** (`scripts/prerender.mjs`) generating static HTML for every route (`/`, `/bio/`, `/portfolio/`, `/blog/`, `/blog/<slug>/`, and `404.html`).
- **SEO & AEO metadata** (`src/lib/seo.js`): route-specific `<title>`, `<meta name="description">`, canonical URLs, Open Graph/Twitter tags, and JSON-LD structured data (`Person`, `WebSite`, `ProfilePage`, `FAQPage`, `CollectionPage`, `Blog`, `BlogPosting`, `BreadcrumbList`).
- **Machine-readable discovery files** emitted on every build:
  - `sitemap.xml`
  - `robots.txt` (includes search and AI answer engine crawlers)
  - `rss.xml`
  - `llms.txt`
- **Performance & accessibility**: one self-hosted, preloaded variable font (Archivo, 90 kB), inline SVG favicon, skip link, `:focus-visible` outlines, semantic landmarks, and small client hydration bundle.
- **Carbon-copy design**: whatever a visitor writes on the home page pad (`src/components/Pad.jsx`) is pressed through to every other page, each on its own colour of paper (`--paper` and `--ink` in `src/index.css`). The mark stays in the visitor's tab (`sessionStorage`) and is never sent anywhere.
- **Bio, Portfolio & Blog**:
  - Bio with focus areas, timeline, and structured FAQ
  - Portfolio with tag filtering (shown from four entries up), highlights, and repo/live links
  - Blog index with tag filtering + individual prerendered article pages with previous/next navigation

## Development

```bash
npm install
npm run dev
```

## Build (SSG)

```bash
npm run build
npm run preview
```

To set your canonical domain for `sitemap.xml`, `robots.txt`, `rss.xml`, `llms.txt`, and JSON-LD URLs:

```bash
VITE_SITE_URL=https://your-domain.com npm run build
```

## Customizing Content

- Site metadata & navigation: `src/data/site.js`
- Bio, capabilities, timeline & FAQ: `src/data/bio.js`
- Portfolio projects: `src/data/projects.js`
- Blog posts: `src/data/posts.js`
