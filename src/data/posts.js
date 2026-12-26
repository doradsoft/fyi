import { splitPath } from '../lib/i18n.js';

// The two languages are separate streams, not translations of each other:
// technical posts in English, Hidushim in Hebrew. A slug may appear once in
// each, and then the language switch leads from one post to the other.
//
// Blocks: paragraph, heading, list, callout, quote (with an optional source),
// code. In a paragraph, `code` in backticks is set as code.
export const posts = [
  {
    lang: 'en',
    slug: 'hello-world',
    datePublished: '2026-12-22',
    dateModified: '2026-12-26',
    tags: ['Notes'],
    title: 'Hello, World',
    description: 'The first post. Technical posts will be added here over time.',
    readingTime: '1 min read',
    blocks: [
      {
        type: 'paragraph',
        text: 'Welcome to my site. When I have something technical to tell, it will go here.',
      },
    ],
  },
  {
    lang: 'he',
    slug: 'hello-world',
    datePublished: '2026-12-22',
    dateModified: '2026-12-26',
    tags: ['כללי'],
    title: 'שלום, עולם',
    description: 'הדף הראשון. חידושים ייכנסו לכאן בהמשך.',
    readingTime: 'דקת קריאה',
    blocks: [
      {
        type: 'paragraph',
        text: 'ברוכים הבאים לאתר שלי. כשיהיה לי חידוש לכתוב, הוא ייכנס לכאן.',
      },
    ],
  },
];

// Newest first.
export function getPosts(lang) {
  return posts
    .filter((post) => post.lang === lang)
    .sort((a, b) => b.datePublished.localeCompare(a.datePublished));
}

export function getPost(slug, lang) {
  return posts.find((post) => post.slug === slug && post.lang === lang) ?? null;
}

export function getPostTags(lang) {
  return Array.from(new Set(getPosts(lang).flatMap((post) => post.tags))).sort();
}

// The slug of a post's route, or null for any other route.
export function getPostSlug(route) {
  return route.match(/^\/blog\/(.+)\/$/)?.[1] ?? null;
}

// Whether a route has a page in the given language. Only posts can lack one.
export function existsIn(route, lang) {
  const slug = getPostSlug(route);
  return !slug || getPost(slug, lang) !== null;
}

// The date a page last changed, for posts only.
export function getPostDate(path) {
  const { lang, route } = splitPath(path);
  return getPost(getPostSlug(route), lang)?.dateModified ?? null;
}
