import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const serverDir = path.join(rootDir, 'dist-server');

function xmlEscape(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function buildSitemapXml(routes, absoluteUrl, posts) {
  const lastModByRoute = new Map();
  for (const post of posts) {
    lastModByRoute.set(`/blog/${post.slug}/`, post.dateModified || post.datePublished);
  }
  const latestPostDate = posts[0]?.dateModified || new Date().toISOString().slice(0, 10);

  const urls = routes
    .map((route) => {
      const lastmod = lastModByRoute.get(route.replace(/^\/he\//, '/')) || latestPostDate;
      const isHome = route === '/' || route === '/he/';
      const priority = isHome ? '1.0' : /\/blog\/.+/.test(route) ? '0.8' : '0.9';
      return [
        '  <url>',
        `    <loc>${xmlEscape(absoluteUrl(route))}</loc>`,
        `    <lastmod>${xmlEscape(lastmod)}</lastmod>`,
        `    <priority>${priority}</priority>`,
        '  </url>',
      ].join('\n');
    })
    .join('\n');

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    urls,
    '</urlset>',
    '',
  ].join('\n');
}

function buildRobotsTxt(absoluteUrl) {
  return [
    'User-agent: *',
    'Allow: /',
    '',
    'User-agent: GPTBot',
    'Allow: /',
    '',
    'User-agent: ClaudeBot',
    'Allow: /',
    '',
    'User-agent: PerplexityBot',
    'Allow: /',
    '',
    'User-agent: Google-Extended',
    'Allow: /',
    '',
    `Sitemap: ${absoluteUrl('/sitemap.xml')}`,
    '',
  ].join('\n');
}

function buildRssXml(site, description, posts, absoluteUrl) {
  const items = posts
    .map((post) => {
      const url = absoluteUrl(`/blog/${post.slug}/`);
      const pubDate = new Date(`${post.datePublished}T00:00:00Z`).toUTCString();
      return [
        '    <item>',
        `      <title>${xmlEscape(post.title)}</title>`,
        `      <link>${xmlEscape(url)}</link>`,
        `      <guid isPermaLink="true">${xmlEscape(url)}</guid>`,
        `      <pubDate>${xmlEscape(pubDate)}</pubDate>`,
        `      <description>${xmlEscape(post.description)}</description>`,
        '    </item>',
      ].join('\n');
    })
    .join('\n');

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">',
    '  <channel>',
    `    <title>${xmlEscape(`${site.name} — Blog`)}</title>`,
    `    <link>${xmlEscape(absoluteUrl('/blog/'))}</link>`,
    `    <description>${xmlEscape(description)}</description>`,
    '    <language>en-us</language>',
    `    <atom:link href="${xmlEscape(absoluteUrl('/rss.xml'))}" rel="self" type="application/rss+xml" />`,
    items,
    '  </channel>',
    '</rss>',
    '',
  ].join('\n');
}

function buildLlmsTxt(site, bio, projects, posts, absoluteUrl) {
  const lines = [
    `# ${site.name}`,
    '',
    `> ${bio.summary}`,
    '',
    '## Contact',
    `- Email: ${site.author.email}`,
    `- GitHub: ${site.author.github}`,
    `- LinkedIn: ${site.author.linkedin}`,
    '',
    '## Pages',
    `- [Home](${absoluteUrl('/')}): Overview, contact links, featured portfolio, and latest writing.`,
    `- [CV](${absoluteUrl('/bio/')}): Experience, skills, education, and a resume to download.`,
    `- [Projects](${absoluteUrl('/portfolio/')}): Selected software engineering projects.`,
    `- [Writing](${absoluteUrl('/blog/')}): Articles and notes.`,
    '',
    `Every page is also available in Hebrew under ${absoluteUrl('/he/')}.`,
    '',
    '## Projects',
    ...projects.map(
      (project) => `- **${project.title}** (${project.kind}): ${project.summary}${project.repoUrl ? ` — ${project.repoUrl}` : ''}`
    ),
    '',
    '## Blog Posts',
    ...posts.map(
      (post) => `- [${post.title}](${absoluteUrl(`/blog/${post.slug}/`)}) (${post.datePublished}): ${post.description}`
    ),
    '',
  ];
  return lines.join('\n');
}

function fillTemplate(template, { html, head, lang, dir }) {
  return template
    .replace('<html lang="en">', `<html lang="${lang}" dir="${dir}">`)
    .replace('<!--app-head-->', () => head)
    .replace('<!--app-html-->', () => html);
}

async function main() {
  const templatePath = path.join(distDir, 'index.html');
  const template = await readFile(templatePath, 'utf8');
  const serverEntryUrl = pathToFileURL(path.join(serverDir, 'entry-server.js')).href;
  const { render, getAllStaticRoutes, site, absoluteUrl, english } = await import(serverEntryUrl);
  const { bio, projects, posts } = english;

  const routes = getAllStaticRoutes();

  for (const route of routes) {
    const pageHtml = fillTemplate(template, render(route));

    const outDir = route === '/' ? distDir : path.join(distDir, route.replace(/^\/|\/$/g, ''));
    await mkdir(outDir, { recursive: true });
    await writeFile(path.join(outDir, 'index.html'), pageHtml, 'utf8');
  }

  // Generate 404.html for static hosts
  const notFoundHtml = fillTemplate(template, render('/404/'));
  await writeFile(path.join(distDir, '404.html'), notFoundHtml, 'utf8');

  // Generate SEO & AEO discovery files
  await writeFile(
    path.join(distDir, 'sitemap.xml'),
    buildSitemapXml(routes, absoluteUrl, posts),
    'utf8'
  );
  await writeFile(path.join(distDir, 'robots.txt'), buildRobotsTxt(absoluteUrl), 'utf8');
  await writeFile(
    path.join(distDir, 'rss.xml'),
    buildRssXml(site, english.description, posts, absoluteUrl),
    'utf8'
  );
  await writeFile(
    path.join(distDir, 'llms.txt'),
    buildLlmsTxt(site, bio, projects, posts, absoluteUrl),
    'utf8'
  );

  // Clean up temporary SSR build folder
  await rm(serverDir, { recursive: true, force: true });

  console.log(`Prerendered ${routes.length} routes + 404.html, sitemap.xml, robots.txt, rss.xml, llms.txt`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
