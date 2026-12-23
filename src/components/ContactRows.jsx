import { site } from '../data/site.js';

const rows = [
  { label: 'Email', value: site.author.email, href: `mailto:${site.author.email}` },
  { label: 'GitHub', value: site.author.alternateName, href: site.author.github },
  { label: 'LinkedIn', value: 'dorad-levinshtein', href: site.author.linkedin },
];

export function ContactRows() {
  return (
    <ul className="contact-rows">
      {rows.map((row) => (
        <li key={row.label}>
          <a
            href={row.href}
            {...(row.href.startsWith('http') && { target: '_blank', rel: 'noreferrer' })}
          >
            <span>{row.label}</span>
            <strong>{row.value}</strong>
          </a>
        </li>
      ))}
    </ul>
  );
}
