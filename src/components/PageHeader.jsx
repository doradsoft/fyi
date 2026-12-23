import { Link } from '../lib/router.jsx';
import { Mark } from './Mark.jsx';

export function PageHeader({ title, lead, copy, trail = [], children }) {
  return (
    <header className="band page-header">
      <div className="page-title">
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          {trail.map((item) => (
            <Link key={item.path} to={item.path}>
              {item.label}
            </Link>
          ))}
          <span aria-current="page">{title}</span>
        </nav>
        {children}
        <h1 className={title.length > 24 ? 'long' : undefined}>{title}</h1>
        <p className="lead">{lead}</p>
      </div>
      <Link className="impression" to="/">
        <Mark />
        <span className="impression-label">
          <span>Copy {copy} of 4</span>
          <span>Write on the top copy</span>
        </span>
      </Link>
    </header>
  );
}
