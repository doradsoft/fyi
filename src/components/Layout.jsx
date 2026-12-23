import { site } from '../data/site.js';
import { getDistance } from '../lib/distance.js';
import { languages } from '../lib/i18n.js';
import { Link, useRouter } from '../lib/router.jsx';
import { Typed, useText } from '../lib/typing.jsx';

export function Layout({ children }) {
  const { lang, route } = useRouter();
  const text = useText();

  const isActive = (path) => (path === '/' ? route === '/' : route.startsWith(path));
  const current = site.nav.find((item) => isActive(item.path));

  return (
    <div className="page">
      <a className="skip-link" href="#main-content">
        {text.skip}
      </a>

      <header className="site-header">
        <nav className="nav" aria-label={text.primaryNav}>
          {site.nav.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              aria-current={isActive(item.path) ? 'page' : undefined}
            >
              <Typed>{text[item.key]}</Typed>
              {current && current !== item && (
                <sup aria-hidden="true">{getDistance(text[current.key], text[item.key])}</sup>
              )}
            </Link>
          ))}
        </nav>
        <nav className="toggle" aria-label={text.languageNav}>
          {languages.map((language) => (
            <Link
              key={language.code}
              to={route}
              lang={language.code}
              hrefLang={language.code}
              aria-label={language.name}
              aria-current={language.code === lang ? 'true' : undefined}
            >
              {language.label}
            </Link>
          ))}
        </nav>
      </header>

      <main id="main-content">{children}</main>

      <footer className="site-footer">
        <p>
          &copy; {new Date().getFullYear()} {text.firstName} {text.lastName}
        </p>
        <div className="footer-links">
          <a href={`mailto:${site.author.email}`}>{text.email}</a>
          <a href={site.author.github} target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a href={site.author.linkedin} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          <a href="/rss.xml">RSS</a>
          <a href="/llms.txt">llms.txt</a>
        </div>
      </footer>
    </div>
  );
}
