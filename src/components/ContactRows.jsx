import { site } from '../data/site.js';
import { useText } from '../lib/typing.jsx';

const rows = [
  { value: site.author.email, href: `mailto:${site.author.email}` },
  { label: 'GitHub', value: site.author.alternateName, href: site.author.github },
  { label: 'LinkedIn', value: 'dorad-levinshtein', href: site.author.linkedin },
];

export function ContactRows() {
  const { email } = useText();

  return (
    <ul className="contact-rows">
      {rows.map((row) => (
        <li key={row.href}>
          <a
            href={row.href}
            {...(row.href.startsWith('http') && { target: '_blank', rel: 'noreferrer' })}
          >
            <span>{row.label ?? email}</span>
            <strong>
              <bdi>{row.value}</bdi>
            </strong>
          </a>
        </li>
      ))}
    </ul>
  );
}
