import { site, absoluteUrl } from '../data/site.js';
import { bio } from '../data/bio.js';
import { projects } from '../data/projects.js';
import { posts, getPostBySlug } from '../data/posts.js';

function personSchema() {
  return {
    '@type': 'Person',
    '@id': `${site.url}/#person`,
    name: site.author.name,
    alternateName: site.author.alternateName,
    jobTitle: site.author.role,
    email: `mailto:${site.author.email}`,
    url: `${site.url}/`,
    sameAs: [site.author.github, site.author.linkedin],
  };
}

function websiteSchema() {
  return {
    '@type': 'WebSite',
    '@id': `${site.url}/#website`,
    url: `${site.url}/`,
    name: `${site.name} — ${site.shortName}`,
    description: site.description,
    inLanguage: 'en',
    publisher: { '@id': `${site.url}/#person` },
  };
}

function breadcrumbSchema(items) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function normalizePath(pathname = '/') {
  if (!pathname || pathname === '/') return '/';
  const cleaned = pathname.split('?')[0].split('#')[0];
  const withLeading = cleaned.startsWith('/') ? cleaned : `/${cleaned}`;
  return withLeading.endsWith('/') ? withLeading : `${withLeading}/`;
}

export function getRouteMeta(pathname) {
  const path = normalizePath(pathname);

  if (path === '/') {
    return {
      path,
      title: site.title,
      description: site.description,
      type: 'website',
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          personSchema(),
          websiteSchema(),
          {
            '@type': 'ProfilePage',
            '@id': `${site.url}/#profilepage`,
            url: absoluteUrl('/'),
            name: site.title,
            description: site.description,
            mainEntity: { '@id': `${site.url}/#person` },
          },
        ],
      },
    };
  }

  if (path === '/bio/') {
    const title = `Bio & FAQ — ${site.name}`;
    const description = bio.summary;
    return {
      path,
      title,
      description,
      type: 'profile',
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          personSchema(),
          {
            '@type': 'ProfilePage',
            url: absoluteUrl('/bio/'),
            name: title,
            description,
            mainEntity: { '@id': `${site.url}/#person` },
          },
          {
            '@type': 'FAQPage',
            mainEntity: bio.faqs.map((faq) => ({
              '@type': 'Question',
              name: faq.question,
              acceptedAnswer: {
                '@type': 'Answer',
                text: faq.answer,
              },
            })),
          },
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Bio', path: '/bio/' },
          ]),
        ],
      },
    };
  }

  if (path === '/portfolio/') {
    const title = `Portfolio — ${site.name}`;
    const description = `Selected software engineering projects and open-source work by ${site.name}.`;
    return {
      path,
      title,
      description,
      type: 'website',
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          personSchema(),
          {
            '@type': 'CollectionPage',
            url: absoluteUrl('/portfolio/'),
            name: title,
            description,
            author: { '@id': `${site.url}/#person` },
            mainEntity: {
              '@type': 'ItemList',
              itemListElement: projects.map((project, index) => ({
                '@type': 'ListItem',
                position: index + 1,
                item: {
                  '@type': 'SoftwareSourceCode',
                  name: project.title,
                  description: project.summary,
                  codeRepository: project.repoUrl || undefined,
                  url: project.liveUrl || project.repoUrl || absoluteUrl('/portfolio/'),
                  programmingLanguage: project.tags,
                  author: { '@id': `${site.url}/#person` },
                },
              })),
            },
          },
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Portfolio', path: '/portfolio/' },
          ]),
        ],
      },
    };
  }

  if (path === '/blog/') {
    const title = `Blog — ${site.name}`;
    const description = `Articles and engineering notes by ${site.name} on web development, performance, SEO, and software design.`;
    return {
      path,
      title,
      description,
      type: 'website',
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          personSchema(),
          {
            '@type': 'Blog',
            url: absoluteUrl('/blog/'),
            name: title,
            description,
            author: { '@id': `${site.url}/#person` },
            blogPost: posts.map((post) => ({
              '@type': 'BlogPosting',
              headline: post.title,
              description: post.description,
              datePublished: post.datePublished,
              dateModified: post.dateModified,
              url: absoluteUrl(`/blog/${post.slug}/`),
              author: { '@id': `${site.url}/#person` },
            })),
          },
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Blog', path: '/blog/' },
          ]),
        ],
      },
    };
  }

  if (path.startsWith('/blog/') && path !== '/blog/') {
    const slug = path.replace(/^\/blog\//, '').replace(/\/$/, '');
    const post = getPostBySlug(slug);
    if (post) {
      const title = `${post.title} — ${site.name}`;
      return {
        path,
        title,
        description: post.description,
        type: 'article',
        publishedTime: post.datePublished,
        modifiedTime: post.dateModified,
        jsonLd: {
          '@context': 'https://schema.org',
          '@graph': [
            personSchema(),
            {
              '@type': 'BlogPosting',
              headline: post.title,
              description: post.description,
              datePublished: post.datePublished,
              dateModified: post.dateModified,
              keywords: post.tags.join(', '),
              mainEntityOfPage: {
                '@type': 'WebPage',
                '@id': absoluteUrl(`/blog/${post.slug}/`),
              },
              url: absoluteUrl(`/blog/${post.slug}/`),
              author: { '@id': `${site.url}/#person` },
              publisher: { '@id': `${site.url}/#person` },
            },
            breadcrumbSchema([
              { name: 'Home', path: '/' },
              { name: 'Blog', path: '/blog/' },
              { name: post.title, path: `/blog/${post.slug}/` },
            ]),
          ],
        },
      };
    }
  }

  return {
    path,
    title: `Page Not Found — ${site.name}`,
    description: site.description,
    type: 'website',
    robots: 'noindex,follow',
    jsonLd: null,
  };
}

export function getAllStaticRoutes() {
  return [
    '/',
    '/bio/',
    '/portfolio/',
    '/blog/',
    ...posts.map((post) => `/blog/${post.slug}/`),
  ];
}

export function buildHeadTags(meta) {
  const canonical = absoluteUrl(meta.path);
  const robots = meta.robots || 'index,follow,max-image-preview:large,max-snippet:-1';
  const tags = [
    `<title>${escapeHtml(meta.title)}</title>`,
    `<meta name="description" content="${escapeAttr(meta.description)}" />`,
    `<meta name="robots" content="${escapeAttr(robots)}" />`,
    `<meta name="author" content="${escapeAttr(site.author.name)}" />`,
    `<link rel="canonical" href="${escapeAttr(canonical)}" />`,
    `<meta property="og:site_name" content="${escapeAttr(`${site.name} — ${site.shortName}`)}" />`,
    `<meta property="og:locale" content="${escapeAttr(site.locale)}" />`,
    `<meta property="og:type" content="${escapeAttr(meta.type || 'website')}" />`,
    `<meta property="og:title" content="${escapeAttr(meta.title)}" />`,
    `<meta property="og:description" content="${escapeAttr(meta.description)}" />`,
    `<meta property="og:url" content="${escapeAttr(canonical)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta property="og:image" content="${escapeAttr(absoluteUrl('/og.png'))}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="${escapeAttr(site.title)}" />`,
    `<meta name="twitter:title" content="${escapeAttr(meta.title)}" />`,
    `<meta name="twitter:description" content="${escapeAttr(meta.description)}" />`,
  ];

  if (meta.publishedTime) {
    tags.push(
      `<meta property="article:published_time" content="${escapeAttr(meta.publishedTime)}" />`
    );
  }
  if (meta.modifiedTime) {
    tags.push(
      `<meta property="article:modified_time" content="${escapeAttr(meta.modifiedTime)}" />`
    );
  }
  if (meta.jsonLd) {
    tags.push(
      `<script type="application/ld+json">${JSON.stringify(meta.jsonLd).replace(/</g, '\\u003c')}</script>`
    );
  }

  return tags.join('\n    ');
}

export function applyClientMeta(pathname) {
  if (typeof document === 'undefined') return;
  const meta = getRouteMeta(pathname);
  document.title = meta.title;

  const setMeta = (selector, attr, value) => {
    const el = document.querySelector(selector);
    if (el && value) el.setAttribute(attr, value);
  };

  setMeta('meta[name="description"]', 'content', meta.description);
  setMeta('link[rel="canonical"]', 'href', absoluteUrl(meta.path));
  setMeta('meta[property="og:title"]', 'content', meta.title);
  setMeta('meta[property="og:description"]', 'content', meta.description);
  setMeta('meta[property="og:url"]', 'content', absoluteUrl(meta.path));
  setMeta('meta[name="twitter:title"]', 'content', meta.title);
  setMeta('meta[name="twitter:description"]', 'content', meta.description);

  const existingJsonLd = document.querySelector('script[type="application/ld+json"]');
  if (meta.jsonLd) {
    const serialized = JSON.stringify(meta.jsonLd);
    if (existingJsonLd) {
      existingJsonLd.textContent = serialized;
    } else {
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.textContent = serialized;
      document.head.appendChild(script);
    }
  } else if (existingJsonLd) {
    existingJsonLd.remove();
  }
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function escapeAttr(value) {
  return escapeHtml(value).replace(/"/g, '&quot;');
}
