import { useState } from 'react';
import { profile, projects, posts } from './data/content.js';

function App() {
  const [selectedPostId, setSelectedPostId] = useState(null);
  const selectedPost = posts.find((post) => post.id === selectedPostId) ?? null;

  return (
    <div className="page">
      <header className="site-header">
        <a className="brand" href="#top">
          {profile.name}
        </a>
        <nav className="nav" aria-label="Primary">
          <a href="#contact">Contact</a>
          <a href="#portfolio">Portfolio</a>
          <a href="#blog">Blog</a>
        </nav>
      </header>

      <main id="top" className="content">
        <section className="hero">
          <p className="eyebrow">{profile.role}</p>
          <h1>{profile.name}</h1>
          <p className="summary">{profile.summary}</p>
          <div className="actions">
            <a className="button primary" href={`mailto:${profile.contact.email}`}>
              Get in touch
            </a>
            <a className="button" href="#portfolio">
              View portfolio
            </a>
          </div>
        </section>

        <section id="contact" className="section">
          <h2>Contact</h2>
          <div className="contact-grid">
            <a className="card link-card" href={`mailto:${profile.contact.email}`}>
              <span className="label">Email</span>
              <span className="value">{profile.contact.email}</span>
            </a>
            <a
              className="card link-card"
              href={profile.contact.github}
              target="_blank"
              rel="noreferrer"
            >
              <span className="label">GitHub</span>
              <span className="value">@doradsoft</span>
            </a>
            <a
              className="card link-card"
              href={profile.contact.linkedin}
              target="_blank"
              rel="noreferrer"
            >
              <span className="label">LinkedIn</span>
              <span className="value">dorad-levinshtein</span>
            </a>
          </div>
        </section>

        <section id="portfolio" className="section">
          <h2>Portfolio</h2>
          <div className="grid">
            {projects.map((project) => (
              <article key={project.id} className="card">
                <div className="card-header">
                  <h3>{project.title}</h3>
                  {project.url && (
                    <a
                      className="text-link"
                      href={project.url}
                      target="_blank"
                      rel="noreferrer"
                    >
                      View &rarr;
                    </a>
                  )}
                </div>
                <p className="card-body">{project.description}</p>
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

        <section id="blog" className="section">
          <h2>Blog</h2>
          {selectedPost ? (
            <article className="card post-reader">
              <button
                type="button"
                className="back-button"
                onClick={() => setSelectedPostId(null)}
              >
                &larr; All posts
              </button>
              <p className="post-date">{selectedPost.date}</p>
              <h3>{selectedPost.title}</h3>
              {selectedPost.body.map((paragraph, index) => (
                <p key={index} className="card-body">
                  {paragraph}
                </p>
              ))}
            </article>
          ) : (
            <div className="grid">
              {posts.map((post) => (
                <article key={post.id} className="card">
                  <p className="post-date">{post.date}</p>
                  <h3>{post.title}</h3>
                  <p className="card-body">{post.excerpt}</p>
                  <button
                    type="button"
                    className="text-link button-reset"
                    onClick={() => setSelectedPostId(post.id)}
                  >
                    Read more &rarr;
                  </button>
                </article>
              ))}
            </div>
          )}
        </section>
      </main>

      <footer className="site-footer">
        <p>
          &copy; {new Date().getFullYear()} {profile.name}
        </p>
      </footer>
    </div>
  );
}

export default App;
