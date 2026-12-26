import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import App from './App.jsx';
import { buildHeadTags, getAllStaticRoutes, getFeedTitle, getRouteMeta } from './lib/seo.js';
import { site, absoluteUrl } from './data/site.js';
import { bio } from './data/bio.js';
import { projects } from './data/projects.js';
import { getPostDate, getPosts, posts } from './data/posts.js';
import { ui } from './data/ui.js';
import { getLanguage, languages, localize, localizePath } from './lib/i18n.js';

export function render(pathname) {
  const html = renderToString(
    <StrictMode>
      <App initialPath={pathname} />
    </StrictMode>
  );
  const meta = getRouteMeta(pathname);
  const head = buildHeadTags(meta);
  return { html, head, lang: meta.lang, dir: getLanguage(meta.lang).dir };
}

// Each language has its own feed, since the posts are not translations.
const feeds = languages.map(({ code }) => ({
  lang: code,
  path: ui[code].rssPath,
  title: getFeedTitle(code),
  description: ui[code].blogDescription,
  blogPath: localizePath('/blog/', code),
  posts: getPosts(code).map(withPath),
}));

function withPath(post) {
  return { ...post, path: localizePath(`/blog/${post.slug}/`, post.lang) };
}

// llms.txt is in English, and lists the posts of both languages.
const english = {
  bio: bio.en,
  projects: projects.map((project) => localize(project, 'en')),
  posts: posts.map(withPath),
};

export { absoluteUrl, english, feeds, getAllStaticRoutes, getPostDate, site };
