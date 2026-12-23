const rawSiteUrl =
  (typeof import.meta !== 'undefined' && import.meta.env?.VITE_SITE_URL) ||
  (typeof process !== 'undefined' && process.env?.SITE_URL) ||
  'https://doradsoft.github.io/fyi';

export const site = {
  name: 'Dorad Levinshtein',
  shortName: 'FYI',
  title: 'Dorad Levinshtein — Software Engineer',
  description:
    'Personal site of Dorad Levinshtein: software engineering bio, contact details, portfolio projects, and technical blog.',
  url: rawSiteUrl.replace(/\/+$/, ''),
  locale: 'en_US',
  author: {
    name: 'Dorad Levinshtein',
    alternateName: 'doradsoft',
    role: 'Software Engineer',
    email: 'doradsoft@gmail.com',
    github: 'https://github.com/doradsoft',
    linkedin: 'https://www.linkedin.com/in/dorad-levinshtein/',
    location: 'Remote / Worldwide',
  },
  nav: [
    { label: 'Home', path: '/' },
    { label: 'Bio', path: '/bio/' },
    { label: 'Portfolio', path: '/portfolio/' },
    { label: 'Blog', path: '/blog/' },
  ],
};

export function absoluteUrl(path = '/') {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return `${site.url}${normalized}`;
}
