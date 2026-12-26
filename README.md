# fyi

Personal site for **Dorad Levinshtein**, built with [Vite](https://vite.dev/), [React 19](https://react.dev/), and static site generation (SSG) for fast load times, SEO, and Answer Engine Optimization (AEO).

## Features

- **SSG prerendering** (`scripts/prerender.mjs`) generating static HTML for every route (`/`, `/bio/`, `/portfolio/`, `/blog/`, `/blog/<slug>/`, and `404.html`).
- **SEO & AEO metadata** (`src/lib/seo.js`): route-specific `<title>`, `<meta name="description">`, canonical URLs, Open Graph/Twitter tags, and JSON-LD structured data (`Person`, `WebSite`, `ProfilePage`, `FAQPage`, `CollectionPage`, `Blog`, `BlogPosting`, `BreadcrumbList`).
- **Machine-readable discovery files** emitted on every build:
  - `sitemap.xml`
  - `robots.txt` (includes search and AI answer engine crawlers)
  - `rss.xml` and `he/rss.xml`, one feed per language
  - `llms.txt`
- **Performance & accessibility**: one self-hosted, preloaded variable font (Rubik, 45 kB for Latin and Hebrew), inline SVG favicon, skip link, `:focus-visible` outlines, semantic landmarks, and small client hydration bundle.
- **English and Hebrew**: every page is prerendered in both languages, with Hebrew under `/he/`, right-to-left layout and `hreflang` links. Switching language briefly shows the text as if typed in the wrong keyboard layout (`src/lib/typing.jsx`).
- **The house**: the home page is a house in cross-section (`src/components/house/`). A basketball follows the scroll from room to room and lights each one (`ball.js`). Switching language slides the rooms to their mirrored side while the ball is passed across (`switch.js`). How Dorad looks in every room is set in `DoradHead.jsx`.
- **Bio, Portfolio & Blog**:
  - Bio with focus areas, timeline, and structured FAQ
  - Portfolio with tag filtering (shown from eight entries up), highlights, and repo/live links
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

## Deployment

Merging to `main` builds the site and deploys it to https://dorad.fyi. See [infra/aws](infra/aws/README.md).

## Customizing Content

Every entry has an `en` and a `he` version side by side.

- Site metadata & navigation: `src/data/site.js`
- Interface text and page descriptions: `src/data/ui.js`
- Bio, capabilities, timeline & FAQ: `src/data/bio.js`
- Portfolio projects: `src/data/projects.js`
- Blog posts: `src/data/posts.js`. Unlike the rest, the languages are separate: technical posts in English, Hidushim in Hebrew.
