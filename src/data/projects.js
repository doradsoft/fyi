export const projects = [
  {
    id: 'fyi',
    title: 'fyi — Personal Site',
    year: '2026',
    status: 'Active',
    featured: true,
    summary:
      'Statically generated (SSG) personal site built with Vite and React 19, engineered for 100/100 PageSpeed, SEO, and Answer Engine Optimization (AEO).',
    highlights: [
      'Custom zero-dependency SSR prerender pipeline emitting static HTML for every route.',
      'Route-specific meta tags, canonical URLs, Open Graph tags, and JSON-LD structured data.',
      'Automatic sitemap.xml, robots.txt, rss.xml, and llms.txt generation at build time.',
    ],
    tags: ['React', 'Vite', 'SSG', 'SEO'],
    repoUrl: 'https://github.com/doradsoft/fyi',
    liveUrl: null,
  },
];

export function getAllProjectTags() {
  return Array.from(new Set(projects.flatMap((project) => project.tags))).sort();
}
