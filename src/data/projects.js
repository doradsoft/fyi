export const projects = [
  {
    id: 'bible-on-site',
    featured: true,
    tags: ['TypeScript', 'C#', 'Rust'],
    repoUrl: 'https://github.com/bible-on-site/bible-on-site',
    liveUrl: 'https://xn--febl3a.co.il/',
    en: {
      title: 'Bible on Site',
      kind: 'Interactive study program: website, app and daily leaflet',
      summary:
        'The complete Hebrew Bible with commentaries and articles, on the web, Android, iOS and Windows.',
    },
    he: {
      title: 'תנך על הפרק',
      kind: 'תכנית לימוד אינטראקטיבית: אתר, יישומון ועלון יומי',
      summary: 'כל התנ״ך עם פירושים ומאמרים, באתר ובאפליקציות לאנדרואיד, iOS ו־Windows.',
    },
  },
  {
    id: 'ulpan',
    featured: true,
    tags: ['Kotlin', 'Android', 'iOS'],
    repoUrl: 'https://github.com/doradsoft/Ulpan',
    liveUrl: 'https://ulpan.games',
    en: {
      title: 'Ulpan',
      kind: 'Educational games for Israeli children',
      summary:
        'Offline learning games in Hebrew. Trace a word, cut a cake into fractions, set a clock or place the cities of refuge on a map. No ads and no sign-in.',
    },
    he: {
      title: 'אולפן',
      kind: 'משחקי למידה חינוכיים לילדים ישראלים',
      summary:
        'משחקי למידה בעברית שעובדים בלי אינטרנט: כותבים מילה, חותכים עוגה לשברים, מכוונים שעון או מניחים את ערי המקלט על המפה. בלי פרסומות ובלי הרשמה.',
    },
  },
  {
    id: 'flip-book',
    featured: true,
    tags: ['TypeScript', 'React', 'Swift'],
    repoUrl: 'https://github.com/doradsoft/flip-book',
    liveUrl: 'https://doradsoft.github.io/flip-book/',
    en: {
      title: 'Flip Book',
      kind: 'Library for the web, Android and iOS',
      summary:
        'Realistic page turning for websites, Android, iPhone and iPad. A book opens from the left for English and from the right for Hebrew.',
    },
    he: {
      title: 'Flip Book',
      kind: 'ספרייה לאתרים, לאנדרואיד ול־iOS',
      summary: 'דפדוף מציאותי באתרים, באנדרואיד, באייפון ובאייפד. ספר באנגלית נפתח משמאל, וספר בעברית נפתח מימין.',
    },
  },
  {
    id: 'wrong-lang',
    featured: true,
    demo: 'keyboard',
    tags: ['TypeScript', 'VS Code', 'MCP'],
    repoUrl: 'https://github.com/doradsoft/wrong-lang',
    liveUrl: null,
    en: {
      title: 'Wrong Lang',
      kind: 'MCP server, as a VS Code extension',
      summary:
        'You looked up and the whole sentence was typed in the wrong keyboard layout. This lets your AI assistant read it anyway.',
    },
    he: {
      title: 'Wrong Lang',
      kind: 'שרת MCP, כתוסף ל־VS Code',
      summary: 'הרמת מבט, וכל המשפט הוקלד בפריסה הלא נכונה. השרת מאפשר לעוזר ה־AI להבין אותו בכל זאת.',
    },
  },
  {
    id: 'deep-pack',
    featured: false,
    tags: ['Node.js', 'npm', 'CLI'],
    repoUrl: 'https://github.com/tar-erpedia/deep-pack',
    liveUrl: null,
    en: {
      title: 'Deep Pack',
      kind: 'Command-line tool',
      summary: 'Packs an npm package together with everything it depends on, so it can be installed on an air-gapped network.',
    },
    he: {
      title: 'Deep Pack',
      kind: 'כלי שורת פקודה',
      summary: 'אורז חבילת npm יחד עם כל מה שהיא תלויה בו, להתקנה ברשת מנותקת מהאינטרנט (air-gapped).',
    },
  },
  {
    id: 'fyi',
    featured: false,
    tags: ['React', 'Vite', 'SSG'],
    repoUrl: 'https://github.com/doradsoft/fyi',
    liveUrl: null,
    en: {
      title: 'dorad.fyi',
      kind: 'This site',
      summary:
        'A house in cross-section, with a basketball that falls from room to room as you scroll. Every page is ready-made HTML in both languages.',
    },
    he: {
      title: 'dorad.fyi',
      kind: 'האתר הזה',
      summary: 'בית בחתך, וכדורסל שנופל מחדר לחדר עם הגלילה. כל דף הוא HTML מוכן מראש בשתי השפות.',
    },
  },
];

export function getAllProjectTags() {
  return Array.from(new Set(projects.flatMap((project) => project.tags))).sort();
}
