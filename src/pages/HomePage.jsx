import { site } from '../data/site.js';
import { bio } from '../data/bio.js';
import { projects } from '../data/projects.js';
import { posts } from '../data/posts.js';
import { Link } from '../lib/router.jsx';

export function HomePage() {
  const featuredProjects = projects.filter((project) => project.featured).slice(0, 3);
  const latestPosts = posts.slice(0, 3);

  return (
    <>
      <section className="hero">
        <p className="eyebrow">{site.author.role}</p>
        <h1>{site.name}</h1>
        <p className="summary">{bio.summary}</p>
        <div className="actions">
          <a className="button primary" href={`mailto:${site.author.email}`}>
            Get in touch
          </a>
          <Link className="button" to="/portfolio/">
            View portfolio
          </Link>
          <Link className="button" to="/bio/">
            Read bio
          </Link>
        </div>
      </section>

      <section id="contact" className="section" aria-labelledby="contact-heading">
        <h2 id="contact-heading">Contact</h2>
        <div className="contact-grid">
          <a className="card link-card" href={`mailto:${site.author.email}`}>
            <span className="label">Email</span>
            <span className="value">{site.author.email}</span>
          </a>
          <a
            className="card link-card"
            href={site.author.github}
            target="_blank"
            rel="noreferrer"
          >
            <span className="label">GitHub</span>
            <span className="value">@{site.author.alternateName}</span>
          </a>
          <a
            className="card link-card"
            href={site.author.linkedin}
            target="_blank"
            rel="noreferrer"
          >
            <span className="label">LinkedIn</span>
            <span className="value">dorad-levinshtein</span>
          </a>
        </div>
      </section>

      <section className="section" aria-labelledby="featured-portfolio-heading">
        <div className="section-header">
          <h2 id="featured-portfolio-heading">Featured Portfolio</h2>
          <Link className="text-link" to="/portfolio/">
            All projects &rarr;
          </Link>
        </div>
        <div className="grid">
          {featuredProjects.map((project) => (
            <article key={project.id} className="card">
              <div className="card-header">
                <h3>{project.title}</h3>
                <span className="meta-pill">{project.year}</span>
              </div>
              <p className="card-body">{project.summary}</p>
              <div className="tags">
                {project.tags.map((tag) => (
                  <span key={tag} className="tag">
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section" aria-labelledby="latest-blog-heading">
        <div className="section-header">
          <h2 id="latest-blog-heading">Latest Writing</h2>
          <Link className="text-link" to="/blog/">
            All posts &rarr;
          </Link>
        </div>
        <div className="grid">
          {latestPosts.map((post) => (
            <article key={post.slug} className="card">
              <p className="post-meta">
                <time dateTime={post.datePublished}>{post.datePublished}</time>
                {' · '}
                <span>{post.readingTime}</span>
              </p>
              <h3>
                <Link className="card-title-link" to={`/blog/${post.slug}/`}>
                  {post.title}
                </Link>
              </h3>
              <p className="card-body">{post.description}</p>
              <Link className="text-link" to={`/blog/${post.slug}/`}>
                Read article &rarr;
              </Link>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
