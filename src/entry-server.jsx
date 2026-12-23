import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import App from './App.jsx';
import { buildHeadTags, getAllStaticRoutes, getRouteMeta } from './lib/seo.js';
import { site, absoluteUrl } from './data/site.js';
import { bio } from './data/bio.js';
import { projects } from './data/projects.js';
import { posts } from './data/posts.js';
import { ui } from './data/ui.js';
import { getLanguage, localize } from './lib/i18n.js';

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

// The discovery files (rss.xml, llms.txt) are in English.
const english = {
  bio: bio.en,
  projects: projects.map((project) => localize(project, 'en')),
  posts: posts.map((post) => localize(post, 'en')),
  description: ui.en.siteDescription,
};

export { absoluteUrl, english, getAllStaticRoutes, site };
