import { localize } from '../lib/i18n.js';
import { useRouter } from '../lib/router.jsx';
import { useText } from '../lib/typing.jsx';
import { KeyboardDemo } from './KeyboardDemo.jsx';

export function ProjectList({ projects, headingLevel: Heading = 'h3' }) {
  const { lang } = useRouter();
  const text = useText();

  return (
    <ul className="rows">
      {projects
        .map((project) => localize(project, lang))
        .map((project) => (
          <li key={project.id} className="row">
            <div>
              <Heading>{project.title}</Heading>
              <p className="muted">{project.kind}</p>
            </div>
            <div>
              <p>{project.summary}</p>
              {project.demo === 'keyboard' && <KeyboardDemo />}
              <p className="row-links">
                {project.liveUrl && (
                  <a className="text-link" href={project.liveUrl} target="_blank" rel="noreferrer">
                    {text.live}
                  </a>
                )}
                <a className="text-link" href={project.repoUrl} target="_blank" rel="noreferrer">
                  {text.source}
                </a>
                <span className="muted">
                  <bdi>{project.tags.join(', ')}</bdi>
                </span>
              </p>
            </div>
          </li>
        ))}
    </ul>
  );
}
