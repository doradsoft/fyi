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
    role: 'Software Architect',
    email: 'doradsoft@gmail.com',
    github: 'https://github.com/doradsoft',
    linkedin: 'https://www.linkedin.com/in/dorad-levinshtein/',
  },
  // A copy of the resume without the phone number: this repository is public.
  resume: '/Dorad-Levinshtein-Resume.pdf',
  nav: [
    { key: 'home', path: '/' },
    { key: 'bio', path: '/bio/' },
    { key: 'portfolio', path: '/portfolio/' },
    { key: 'blog', path: '/blog/' },
  ],
};

export function absoluteUrl(path = '/') {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return `${site.url}${normalized}`;
}
