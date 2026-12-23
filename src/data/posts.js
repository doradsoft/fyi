export const posts = [
  {
    slug: 'building-a-fast-ssg-personal-site',
    datePublished: '2026-12-23',
    dateModified: '2026-12-23',
    tags: ['SSG', 'Vite', 'SEO', 'Performance'],
    en: {
      title: 'Building a Fast, SEO & AEO-Friendly Site with Vite and React SSG',
      description:
        'Why static site generation without extra framework bloat delivers instant first paint, clean structured data, and easy discoverability for search and AI answer engines.',
      readingTime: '3 min read',
      blocks: [
        {
          type: 'paragraph',
          text: 'Personal sites rarely need heavy client-side frameworks, blocking webfonts, or complex backend servers. Pre-rendering every route at build time keeps runtime cost near zero while giving both search engines and AI answer engines complete, semantic HTML immediately on the first byte.',
        },
        {
          type: 'heading',
          text: 'What SSG buys you',
        },
        {
          type: 'list',
          items: [
            'Instant First Contentful Paint and Largest Contentful Paint because HTML arrives ready to read.',
            'Reliable crawling by traditional search engines and AI crawlers that do not execute JavaScript.',
            'Simple, static hosting on GitHub Pages, Cloudflare Pages, Netlify, or any CDN.',
          ],
        },
        {
          type: 'heading',
          text: 'Designing for SEO and AEO together',
        },
        {
          type: 'paragraph',
          text: 'Search Engine Optimization (SEO) and Answer Engine Optimization (AEO) reinforce each other when your content is clear, structured, and direct. Every route on this site includes a single descriptive H1, answer-first summary copy, canonical metadata, JSON-LD schema markup, and a root-level llms.txt index.',
        },
      ],
    },
    he: {
      title: 'בניית אתר אישי מהיר עם Vite ו־React',
      description: 'למה אתר סטטי, בלי שכבות מיותרות, נטען מיד ונקרא היטב גם במנועי חיפוש וגם במנועי תשובות.',
      readingTime: '3 דקות קריאה',
      blocks: [
        {
          type: 'paragraph',
          text: 'אתר אישי כמעט אף פעם לא צריך פריימוורק כבד, גופנים שחוסמים את הטעינה או שרת מורכב. כשכל דף נבנה מראש, עלות ההרצה קרובה לאפס, ומנועי חיפוש ומנועי תשובות מקבלים HTML מלא כבר מהבייט הראשון.',
        },
        {
          type: 'heading',
          text: 'מה מרוויחים מבנייה מראש',
        },
        {
          type: 'list',
          items: [
            'התוכן מופיע מיד, כי ה־HTML מגיע מוכן לקריאה.',
            'סריקה אמינה גם של מנועי חיפוש וגם של סורקי AI שלא מריצים JavaScript.',
            'אירוח סטטי פשוט ב־GitHub Pages, ב־Cloudflare Pages, ב־Netlify או בכל CDN.',
          ],
        },
        {
          type: 'heading',
          text: 'גם למנועי חיפוש וגם למנועי תשובות',
        },
        {
          type: 'paragraph',
          text: 'אופטימיזציה למנועי חיפוש (SEO) ולמנועי תשובות (AEO) מחזקות זו את זו כשהתוכן ברור, מובנה וישיר. בכל דף באתר יש כותרת ראשית אחת, תקציר שפותח בתשובה, כתובת קנונית וסימון JSON-LD, ובשורש האתר יש קובץ llms.txt.',
        },
      ],
    },
  },
  {
    slug: 'hello-world',
    datePublished: '2026-12-22',
    dateModified: '2026-12-22',
    tags: ['Notes', 'Personal'],
    en: {
      title: 'Hello, World',
      description:
        'Launching this new personal site to keep bio, contact details, portfolio projects, and notes in one simple repository.',
      readingTime: '1 min read',
      blocks: [
        {
          type: 'paragraph',
          text: 'Welcome! I created this repository as a lightweight home for my bio, portfolio, writing, and basic contact information.',
        },
        {
          type: 'paragraph',
          text: 'It is intentionally minimal — React, Vite, structured data modules, and a build-time prerender step so adding new projects or blog posts takes seconds.',
        },
      ],
    },
    he: {
      title: 'שלום, עולם',
      description: 'האתר החדש עולה לאוויר: אודות, פרויקטים, פרטי קשר ורשימות במקום אחד.',
      readingTime: 'דקת קריאה',
      blocks: [
        {
          type: 'paragraph',
          text: 'ברוכים הבאים! זה בית קטן לקצת עליי, לפרויקטים, לכתיבה ולפרטי הקשר.',
        },
        {
          type: 'paragraph',
          text: 'הוא מינימלי בכוונה: React, Vite, קובצי נתונים פשוטים ושלב בנייה אחד, כך שהוספת פרויקט או פוסט לוקחת שניות.',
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
