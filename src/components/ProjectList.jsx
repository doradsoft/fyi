export function ProjectList({ projects, headingLevel: Heading = 'h3', detailed = false }) {
  return (
    <ul className="rows">
      {projects.map((project) => (
        <li key={project.id} className="row">
          <p className="row-meta">
            <span>{project.year}</span>
            <span>{project.status}</span>
          </p>
          <div>
            <Heading>{project.title}</Heading>
            <p>{project.summary}</p>
            {detailed && project.highlights?.length > 0 && (
              <ul className="highlights">
                {project.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
            )}
            <p className="tags">{project.tags.join(', ')}</p>
            {(project.repoUrl || project.liveUrl) && (
              <p className="row-links">
                {project.repoUrl && (
                  <a className="text-link" href={project.repoUrl} target="_blank" rel="noreferrer">
                    Source code
                  </a>
                )}
                {project.liveUrl && (
                  <a className="text-link" href={project.liveUrl} target="_blank" rel="noreferrer">
                    Live site
                  </a>
                )}
              </p>
            )}
          </div>
        </li>
      ))}
    </ul>
  );
}
