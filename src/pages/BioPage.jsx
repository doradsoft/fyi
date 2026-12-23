import { bio } from '../data/bio.js';
import { site } from '../data/site.js';
import { Link } from '../lib/router.jsx';

export function BioPage() {
  return (
    <>
      <header className="page-header">
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">Bio</span>
        </nav>
        <h1>Bio</h1>
        <p className="lead">{bio.headline}</p>
      </header>

      <section className="section prose" aria-labelledby="about-heading">
        <h2 id="about-heading">About</h2>
        <p>{bio.summary}</p>
        {bio.paragraphs.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </section>

      <section className="section" aria-labelledby="capabilities-heading">
        <h2 id="capabilities-heading">Focus Areas</h2>
        <div className="card-grid">
          {bio.capabilities.map((capability) => (
            <article key={capability.title} className="card">
              <h3>{capability.title}</h3>
              <p className="card-body">{capability.description}</p>
              <div className="tags">
                {capability.skills.map((skill) => (
                  <span key={skill} className="tag">
                    {skill}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section" aria-labelledby="timeline-heading">
        <h2 id="timeline-heading">Experience</h2>
        <ol className="timeline">
          {bio.timeline.map((item) => (
            <li key={`${item.period}-${item.role}`} className="card timeline-item">
              <p className="post-meta">{item.period}</p>
              <h3>
                {item.role} — {item.organization}
              </h3>
              <p className="card-body">{item.summary}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="section" aria-labelledby="faq-heading">
        <h2 id="faq-heading">FAQ</h2>
        <div className="faq-list">
          {bio.faqs.map((faq) => (
            <article key={faq.question} className="card faq-item">
              <h3>{faq.question}</h3>
              <p className="card-body">{faq.answer}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section" aria-labelledby="bio-contact-heading">
        <h2 id="bio-contact-heading">Contact</h2>
        <p className="card-body">
          Reach out via{' '}
          <a className="text-link" href={`mailto:${site.author.email}`}>
            {site.author.email}
          </a>
          ,{' '}
          <a
            className="text-link"
            href={site.author.github}
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>
          , or{' '}
          <a
            className="text-link"
            href={site.author.linkedin}
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>
          .
        </p>
      </section>
    </>
  );
}
