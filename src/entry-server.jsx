import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import App from './App.jsx';
import { buildHeadTags, getAllStaticRoutes, getRouteMeta } from './lib/seo.js';
import { site, absoluteUrl } from './data/site.js';
import { bio } from './data/bio.js';
import { projects } from './data/projects.js';
import { posts } from './data/posts.js';

export function render(pathname) {
  const html = renderToString(
    <StrictMode>
      <App initialPath={pathname} />
    </StrictMode>
  );
  const meta = getRouteMeta(pathname);
  const head = buildHeadTags(meta);
  return { html, head, meta };
}

export { getAllStaticRoutes, site, absoluteUrl, bio, projects, posts };
