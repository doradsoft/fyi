import { bio } from '../data/bio.js';
import { ContactRows } from '../components/ContactRows.jsx';
import { PageHeader } from '../components/PageHeader.jsx';

export function BioPage() {
  return (
    <>
      <PageHeader title="Bio" lead={bio.headline} copy={2} />

      <section className="band split" aria-labelledby="about-heading">
        <h2 id="about-heading">About</h2>
        <div className="prose">
          <p>{bio.summary}</p>
          {bio.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </section>

      <section className="band" aria-labelledby="capabilities-heading">
        <h2 id="capabilities-heading">Focus areas</h2>
        <div className="cells">
          {bio.capabilities.map((capability) => (
            <article key={capability.title}>
              <h3>{capability.title}</h3>
              <p>{capability.description}</p>
              <ul className="skills">
                {capability.skills.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="band split" aria-labelledby="timeline-heading">
        <h2 id="timeline-heading">Experience</h2>
        <ol className="rows">
          {bio.timeline.map((item) => (
            <li key={`${item.period}-${item.role}`} className="row">
              <p className="row-meta">
                <span>{item.period}</span>
              </p>
              <div>
                <h3>
                  {item.role}, {item.organization}
                </h3>
                <p>{item.summary}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="band split" aria-labelledby="faq-heading">
        <h2 id="faq-heading">Questions</h2>
        <div className="faq">
          {bio.faqs.map((faq) => (
            <article key={faq.question}>
              <h3>{faq.question}</h3>
              <p>{faq.answer}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="band split" aria-labelledby="bio-contact-heading">
        <h2 id="bio-contact-heading">Contact</h2>
        <ContactRows />
      </section>
    </>
  );
}
