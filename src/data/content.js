export const profile = {
  name: 'Dorad Levinshtein',
  role: 'Software Engineer',
  location: 'Available worldwide',
  summary:
    'Welcome to my corner of the web — a place for basic contact information, selected projects, and occasional writing.',
  contact: {
    email: 'doradsoft@gmail.com',
    github: 'https://github.com/doradsoft',
    linkedin: 'https://www.linkedin.com/in/dorad-levinshtein/',
  },
};

export const projects = [
  {
    id: 'fyi',
    title: 'fyi',
    description:
      'This personal site built with Vite and React to house contact details, portfolio projects, and blog notes.',
    tags: ['React', 'Vite', 'Personal Site'],
    url: 'https://github.com/doradsoft/fyi',
  },
];

export const posts = [
  {
    id: 'hello-world',
    title: 'Hello, World',
    date: '2026-12-23',
    excerpt:
      'Launching this new personal site to keep projects, notes, and contact details in one simple place.',
    body: [
      'Welcome! I created this repository as a lightweight home for my portfolio, writing, and basic contact information.',
      'It is intentionally minimal — just React, Vite, and a single content file so adding new projects or blog posts takes seconds.',
    ],
  },
];
