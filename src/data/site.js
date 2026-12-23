const rawSiteUrl =
  (typeof import.meta !== 'undefined' && import.meta.env?.VITE_SITE_URL) ||
  (typeof process !== 'undefined' && process.env?.SITE_URL) ||
  'https://dorad.fyi';

export const site = {
  name: 'Dorad Levinshtein',
  shortName: 'FYI',
  url: rawSiteUrl.replace(/\/+$/, ''),
  author: {
    name: 'Dorad Levinshtein',
    alternateName: 'doradsoft',
    role: 'Software Engineer',
    email: 'doradsoft@gmail.com',
    github: 'https://github.com/doradsoft',
    linkedin: 'https://www.linkedin.com/in/dorad-levinshtein/',
  },
  nav: [
    { key: 'home', path: '/' },
    { key: 'portfolio', path: '/portfolio/' },
    { key: 'bio', path: '/bio/' },
    { key: 'blog', path: '/blog/' },
  ],
};

export function absoluteUrl(path = '/') {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return `${site.url}${normalized}`;
}
