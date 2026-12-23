import { bio as bios } from '../data/bio.js';
import { ContactRows } from '../components/ContactRows.jsx';
import { TeamScene } from '../components/house/TeamScene.jsx';
import { OffWork } from '../components/OffWork.jsx';
import { PageHeader } from '../components/PageHeader.jsx';
import { site } from '../data/site.js';
import { useRouter } from '../lib/router.jsx';
import { Typed, useText } from '../lib/typing.jsx';

function Points({ points }) {
  return (
    <ul className="points">
      {points.map((point) => (
        <li key={point.text ?? point}>
          {point.url ? (
            <a className="text-link" href={point.url} target="_blank" rel="noreferrer">
              {point.text}
            </a>
          ) : (
            point
          )}
        </li>
      ))}
    </ul>
  );
}

export function BioPage() {
  const { lang } = useRouter();
  const text = useText();
  const bio = bios[lang];

  return (
    <>
      <PageHeader title={text.bio} lead={bio.headline} scene={TeamScene}>
        <a className="button" href={site.resume} download>
          <Typed>{text.downloadResume}</Typed>
        </a>
      </PageHeader>

      <section className="band split" aria-labelledby="about">
        <h2 id="about"><Typed>{text.about}</Typed></h2>
        <div className="prose">
          {bio.paragraphs.map((paragraph) => (
            <p key={paragraph}><Typed>{paragraph}</Typed></p>
          ))}
        </div>
      </section>

      <section className="band split" aria-labelledby="experience">
        <h2 id="experience">
          <Typed>{text.experience}</Typed>
        </h2>
        <ol className="stack">
          {bio.timeline.map((item) => (
            <li key={item.period}>
              <div className="job">
                <img src={item.logo} alt="" width="56" height="56" />
                <div>
                  <h3>
                    {item.role}, <bdi>{item.organization}</bdi>
                  </h3>
                  <p className="muted">{item.period}</p>
                </div>
              </div>
              <Points points={item.points} />
              {item.roles && (
                <ol className="sub-roles">
                  {item.roles.map((role) => (
                    <li key={role.duration}>
                      <h4>{role.title}</h4>
                      <p className="muted">{role.duration}</p>
                      <Points points={role.points} />
                      {role.links?.map((link) => (
                        <a
                          key={link.url}
                          className="press"
                          href={link.url}
                          target="_blank"
                          rel="noreferrer"
                        >
                          <span>{link.source}</span>
                          {link.title}
                        </a>
                      ))}
                    </li>
                  ))}
                </ol>
              )}
              <p className="muted">
                <bdi>{item.stack}</bdi>
              </p>
            </li>
          ))}
        </ol>
      </section>

      <section className="band" aria-labelledby="skills">
        <h2 id="skills">
          <Typed>{text.skills}</Typed>
        </h2>
        <div className="columns">
          {bio.skills.map((group) => (
            <article key={group.title}>
              <h3>{group.title}</h3>
              <ul>
                {group.items.map((skill) => (
                  <li key={skill}>
                    <bdi>{skill}</bdi>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="band split" aria-labelledby="education">
        <h2 id="education">
          <Typed>{text.education}</Typed>
        </h2>
        <ul className="stack">
          {bio.education.map((item) => (
            <li key={item.title}>
              <h3>{item.title}</h3>
              <p className="muted">{item.place}</p>
              {item.note && <p>{item.note}</p>}
            </li>
          ))}
        </ul>
      </section>

      <section className="band" aria-labelledby="off-work">
        <h2 id="off-work">
          <Typed>{text.offWork.title}</Typed>
        </h2>
        <OffWork />
      </section>

      <section className="band split" aria-labelledby="questions">
        <h2 id="questions"><Typed>{text.questions}</Typed></h2>
        <div className="stack">
          {bio.faqs.map((faq) => (
            <article key={faq.question}>
              <h3>{faq.question}</h3>
              <p>{faq.answer}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="band contact" aria-labelledby="bio-contact">
        <h2 id="bio-contact"><Typed>{text.contact}</Typed></h2>
        <ContactRows />
      </section>
    </>
  );
}
