import { site } from '../data/site.js';
import { Link, useRouter } from '../lib/router.jsx';

const pages = {
  '/': 'home',
  '/bio/': 'canary',
  '/portfolio/': 'pink',
  '/blog/': 'goldenrod',
};

function getPly(path) {
  if (path.startsWith('/blog/')) return pages['/blog/'];
  return pages[path] ?? 'white';
}

export function Layout({ children }) {
  const { path } = useRouter();

  const isActive = (navPath) => {
    if (navPath === '/') return path === '/';
    return path === navPath || path.startsWith(navPath);
  };

  return (
    <div className={`page ply-${getPly(path)}`}>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>

      <header className="site-header">
        <Link className="brand" to="/">
          {site.name}
        </Link>
        <nav className="nav" aria-label="Primary">
          {site.nav.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              aria-current={isActive(item.path) ? 'page' : undefined}
              className={`tab ply-${pages[item.path] === 'home' ? 'white' : pages[item.path]}`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </header>

      <main id="main-content">
        {children}
      </main>

      <footer className="site-footer">
        <p>
          &copy; {new Date().getFullYear()} {site.name}
        </p>
        <div className="footer-links">
          <a href={`mailto:${site.author.email}`}>Email</a>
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
