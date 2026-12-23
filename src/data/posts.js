export const posts = [
  {
    slug: 'building-a-fast-ssg-personal-site',
    title: 'Building a Fast, SEO & AEO-Friendly Site with Vite and React SSG',
    description:
      'Why static site generation without extra framework bloat delivers instant first paint, clean structured data, and easy discoverability for search and AI answer engines.',
    datePublished: '2026-12-23',
    dateModified: '2026-12-23',
    readingTime: '3 min read',
    tags: ['SSG', 'Vite', 'SEO', 'Performance'],
    blocks: [
      {
        type: 'paragraph',
        text: 'Personal sites rarely need heavy client-side frameworks, blocking webfonts, or complex backend servers. Pre-rendering every route at build time keeps runtime cost near zero while giving both search engines and AI answer engines complete, semantic HTML immediately on the first byte.',
      },
      {
        type: 'heading',
        text: 'What SSG buys you',
      },
      {
        type: 'list',
        items: [
          'Instant First Contentful Paint and Largest Contentful Paint because HTML arrives ready to read.',
          'Reliable crawling by traditional search engines and AI crawlers that do not execute JavaScript.',
          'Simple, static hosting on GitHub Pages, Cloudflare Pages, Netlify, or any CDN.',
        ],
      },
      {
        type: 'heading',
        text: 'Designing for SEO and AEO together',
      },
      {
        type: 'paragraph',
        text: 'Search Engine Optimization (SEO) and Answer Engine Optimization (AEO) reinforce each other when your content is clear, structured, and direct. Every route on this site includes a single descriptive H1, answer-first summary copy, canonical metadata, JSON-LD schema markup, and a root-level llms.txt index.',
      },
      {
        type: 'callout',
        text: 'Tip: To publish a new article, add an entry to src/data/posts.js and run npm run build. The prerender script automatically creates the static HTML page, updates sitemap.xml, rss.xml, and llms.txt.',
      },
    ],
  },
  {
    slug: 'hello-world',
    title: 'Hello, World',
    description:
      'Launching this new personal site to keep bio, contact details, portfolio projects, and notes in one simple repository.',
    datePublished: '2026-12-22',
    dateModified: '2026-12-22',
    readingTime: '1 min read',
    tags: ['Notes', 'Personal'],
    blocks: [
      {
        type: 'paragraph',
        text: 'Welcome! I created this repository as a lightweight home for my bio, portfolio, writing, and basic contact information.',
      },
      {
        type: 'paragraph',
        text: 'It is intentionally minimal — React, Vite, structured data modules, and a build-time prerender step so adding new projects or blog posts takes seconds.',
      },
    ],
  },
];

export function getPostBySlug(slug) {
  return posts.find((post) => post.slug === slug) ?? null;
}

export function getAllPostTags() {
  return Array.from(new Set(posts.flatMap((post) => post.tags))).sort();
}
