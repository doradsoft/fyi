import { Link } from '../lib/router.jsx';

export function NotFoundPage() {
  return (
    <section className="band not-found">
      <p className="void" aria-hidden="true">
        VOID
      </p>
      <h1>Page not found</h1>
      <p className="lead">The page you are looking for does not exist or has moved.</p>
      <div className="actions">
        <Link className="button primary" to="/">
          Back home
        </Link>
        <Link className="button" to="/blog/">
          Browse blog
        </Link>
      </div>
    </section>
  );
}
