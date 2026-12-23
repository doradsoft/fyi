export const languages = [
  { code: 'en', label: 'En', name: 'English', dir: 'ltr', locale: 'en-GB' },
  { code: 'he', label: 'עב', name: 'עברית', dir: 'rtl', locale: 'he-IL' },
];

export function getLanguage(code) {
  return languages.find((language) => language.code === code);
}

// English lives at the root, Hebrew under /he/.
export function splitPath(path) {
  if (path.startsWith('/he/')) return { lang: 'he', route: path.slice(3) };
  return { lang: 'en', route: path };
}

export function localizePath(route, lang) {
  return lang === 'he' ? `/he${route}` : route;
}

// Data entries keep shared fields at the top and translated ones under en / he.
export function localize({ en, he, ...shared }, lang) {
  return { ...shared, ...(lang === 'he' ? he : en) };
}

export function formatDate(isoDate, lang) {
  return new Date(`${isoDate}T00:00:00Z`).toLocaleDateString(getLanguage(lang).locale, {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });
}
