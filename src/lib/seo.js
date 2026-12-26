import { site, absoluteUrl } from '../data/site.js';
import { bio as bios } from '../data/bio.js';
import { projects as allProjects } from '../data/projects.js';
import { posts as allPosts, existsIn, getPost, getPosts, getPostSlug } from '../data/posts.js';
import { ui } from '../data/ui.js';
import { getLanguage, languages, localize, localizePath, splitPath } from './i18n.js';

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

function websiteSchema(lang) {
  return {
    '@type': 'WebSite',
    '@id': `${site.url}/#website`,
    url: `${site.url}/`,
    name: `${site.name} — ${site.shortName}`,
    description: ui[lang].siteDescription,
    inLanguage: ['en', 'he'],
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
  const { lang, route } = splitPath(path);
  const text = ui[lang];
  const fullName = `${text.firstName} ${text.lastName}`;
  const bio = bios[lang];
  const projects = allProjects.map((project) => localize(project, lang));
  const posts = getPosts(lang);
  const localUrl = (to) => absoluteUrl(localizePath(to, lang));
  const crumb = (key, to) => ({ name: text[key], path: localizePath(to, lang) });

  if (route === '/') {
    return {
      path,
      lang,
      route,
      title: text.siteTitle,
      description: text.siteDescription,
      type: 'website',
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          personSchema(),
          websiteSchema(lang),
          {
            '@type': 'ProfilePage',
            '@id': `${site.url}/#profilepage`,
            url: localUrl('/'),
            name: text.siteTitle,
            description: text.siteDescription,
            mainEntity: { '@id': `${site.url}/#person` },
          },
        ],
      },
    };
  }

  if (route === '/bio/') {
    const title = `${text.bio} — ${fullName}`;
    const description = bio.summary;
    return {
      path,
      lang,
      route,
      title,
      description,
      type: 'profile',
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          personSchema(),
          {
            '@type': 'ProfilePage',
            url: localUrl('/bio/'),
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
            crumb('home', '/'),
            crumb('bio', '/bio/'),
          ]),
        ],
      },
    };
  }

  if (route === '/portfolio/') {
    const title = `${text.portfolio} — ${fullName}`;
    const description = text.portfolioDescription;
    return {
      path,
      lang,
      route,
      title,
      description,
      type: 'website',
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          personSchema(),
          {
            '@type': 'CollectionPage',
            url: localUrl('/portfolio/'),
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
                  url: project.liveUrl || project.repoUrl || localUrl('/portfolio/'),
                  programmingLanguage: project.tags,
                  author: { '@id': `${site.url}/#person` },
                },
              })),
            },
          },
          breadcrumbSchema([
            crumb('home', '/'),
            crumb('portfolio', '/portfolio/'),
          ]),
        ],
      },
    };
  }

  if (route === '/blog/') {
    const title = `${text.blog} — ${fullName}`;
    const description = text.blogDescription;
    return {
      path,
      lang,
      route,
      title,
      description,
      type: 'website',
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          personSchema(),
          {
            '@type': 'Blog',
            url: localUrl('/blog/'),
            name: title,
            description,
            author: { '@id': `${site.url}/#person` },
            blogPost: posts.map((post) => ({
              '@type': 'BlogPosting',
              headline: post.title,
              description: post.description,
              datePublished: post.datePublished,
              dateModified: post.dateModified,
              url: localUrl(`/blog/${post.slug}/`),
              author: { '@id': `${site.url}/#person` },
            })),
          },
          breadcrumbSchema([
            crumb('home', '/'),
            crumb('blog', '/blog/'),
          ]),
        ],
      },
    };
  }

  if (getPostSlug(route)) {
    const post = getPost(getPostSlug(route), lang);
    if (post) {
      const title = `${post.title} — ${fullName}`;
      return {
        path,
        lang,
        route,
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
                '@id': localUrl(`/blog/${post.slug}/`),
              },
              url: localUrl(`/blog/${post.slug}/`),
              author: { '@id': `${site.url}/#person` },
              publisher: { '@id': `${site.url}/#person` },
            },
            breadcrumbSchema([
              crumb('home', '/'),
              crumb('blog', '/blog/'),
              { name: post.title, path },
            ]),
          ],
        },
      };
    }
  }

  return {
    path,
    lang,
    route,
    title: `${text.notFoundTitle} — ${fullName}`,
    description: text.siteDescription,
    type: 'website',
    robots: 'noindex,follow',
    jsonLd: null,
  };
}

export function getAllStaticRoutes() {
  const routes = ['/', '/bio/', '/portfolio/', '/blog/'];
  return [
    ...languages.flatMap(({ code }) => routes.map((route) => localizePath(route, code))),
    ...allPosts.map((post) => localizePath(`/blog/${post.slug}/`, post.lang)),
  ];
}

// The same page in each language that has it.
function getAlternates(route) {
  return languages
    .filter(({ code }) => existsIn(route, code))
    .map(({ code }) => ({ code, url: absoluteUrl(localizePath(route, code)) }));
}

export function getFeedTitle(lang) {
  const text = ui[lang];
  return `${text.firstName} ${text.lastName} — ${text.blog}`;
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
    `<meta property="og:locale" content="${meta.lang === 'he' ? 'he_IL' : 'en_US'}" />`,
    `<meta property="og:type" content="${escapeAttr(meta.type || 'website')}" />`,
    `<meta property="og:title" content="${escapeAttr(meta.title)}" />`,
    `<meta property="og:description" content="${escapeAttr(meta.description)}" />`,
    `<meta property="og:url" content="${escapeAttr(canonical)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta property="og:image" content="${escapeAttr(absoluteUrl('/og.png'))}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="${escapeAttr(ui[meta.lang].siteTitle)}" />`,
    `<meta name="twitter:title" content="${escapeAttr(meta.title)}" />`,
    `<meta name="twitter:description" content="${escapeAttr(meta.description)}" />`,
  ];

  if (!meta.robots) {
    for (const { code, url } of getAlternates(meta.route)) {
      tags.push(`<link rel="alternate" hreflang="${code}" href="${escapeAttr(url)}" />`);
    }
  }
  tags.push(
    `<link rel="alternate" type="application/rss+xml" title="${escapeAttr(getFeedTitle(meta.lang))}" href="${ui[meta.lang].rssPath}" />`
  );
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
  document.documentElement.lang = meta.lang;
  document.documentElement.dir = getLanguage(meta.lang).dir;

  const setMeta = (selector, attr, value) => {
    const el = document.querySelector(selector);
    if (el && value) el.setAttribute(attr, value);
  };

  setMeta('meta[name="description"]', 'content', meta.description);
  setMeta('link[rel="canonical"]', 'href', absoluteUrl(meta.path));
  for (const link of document.querySelectorAll('link[hreflang]')) link.remove();
  for (const { code, url } of meta.robots ? [] : getAlternates(meta.route)) {
    const link = document.createElement('link');
    link.rel = 'alternate';
    link.hreflang = code;
    link.href = url;
    document.head.appendChild(link);
  }
  setMeta('link[type="application/rss+xml"]', 'href', ui[meta.lang].rssPath);
  setMeta('link[type="application/rss+xml"]', 'title', getFeedTitle(meta.lang));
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
