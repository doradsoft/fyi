import { useState } from 'react';
import { projects, getAllProjectTags } from '../data/projects.js';
import { Link } from '../lib/router.jsx';

export function PortfolioPage() {
  const [selectedTag, setSelectedTag] = useState('All');
  const tags = ['All', ...getAllProjectTags()];
  const visibleProjects =
    selectedTag === 'All'
      ? projects
      : projects.filter((project) => project.tags.includes(selectedTag));

  return (
    <>
      <header className="page-header">
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">Portfolio</span>
        </nav>
        <h1>Portfolio</h1>
        <p className="lead">
          Selected software engineering projects, web applications, and open-source tools.
        </p>
      </header>

      <section className="section" aria-label="Project list">
        <div className="filter-bar" role="group" aria-label="Filter projects by tag">
          {tags.map((tag) => (
            <button
              key={tag}
              type="button"
              className={selectedTag === tag ? 'filter-button active' : 'filter-button'}
              onClick={() => setSelectedTag(tag)}
              aria-pressed={selectedTag === tag}
            >
              {tag}
            </button>
          ))}
        </div>

        <div className="grid">
          {visibleProjects.map((project) => (
            <article key={project.id} className="card">
              <div className="card-header">
                <h2>{project.title}</h2>
                <span className="meta-pill">
                  {project.status} · {project.year}
                </span>
              </div>
              <p className="card-body">{project.summary}</p>
              {project.highlights?.length > 0 && (
                <ul className="highlights">
                  {project.highlights.map((highlight, index) => (
                    <li key={index}>{highlight}</li>
                  ))}
                </ul>
              )}
              <div className="card-footer">
                <div className="tags">
                  {project.tags.map((tag) => (
                    <span key={tag} className="tag">
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="project-links">
                  {project.repoUrl && (
                    <a
                      className="text-link"
                      href={project.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Source &rarr;
                    </a>
                  )}
                  {project.liveUrl && (
                    <a
                      className="text-link"
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Live &rarr;
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
