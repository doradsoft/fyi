import { Typed } from '../lib/typing.jsx';

export function PageHeader({ title, lead, scene: Scene, isDark = false, children }) {
  return (
    <header className="page-header">
      <div>
        <h1>
          <Typed>{title}</Typed>
        </h1>
        <p className="lead">
          <Typed>{lead}</Typed>
        </p>
        {children}
      </div>
      <div className={isDark ? 'room' : 'room is-lit'}>
        <Scene />
      </div>
    </header>
  );
}
