export const posts = [
  {
    slug: 'hello-world',
    datePublished: '2026-12-22',
    dateModified: '2026-12-22',
    tags: ['Notes', 'Personal'],
    en: {
      title: 'Hello, World',
      description: 'The first post. More writing will be added here over time.',
      readingTime: '1 min read',
      blocks: [
        {
          type: 'paragraph',
          text: 'Welcome to my site. When I have something to tell, it will go here.',
        },
      ],
    },
    he: {
      title: 'שלום, עולם',
      description: 'החיבור הראשון. חיבורים נוספים ייכנסו לכאן בהמשך.',
      readingTime: 'דקת קריאה',
      blocks: [
        {
          type: 'paragraph',
          text: 'ברוכים הבאים לאתר שלי. כשיהיה לי מה לספר, זה ייכנס לכאן.',
        },
      ],
    },
  },
];

export function getPostBySlug(slug) {
  return posts.find((post) => post.slug === slug) ?? null;
}

export function getAllPostTags() {
  return Array.from(new Set(posts.flatMap((post) => post.tags))).sort();
}
