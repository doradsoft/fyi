import { bio as bios } from '../data/bio.js';
import { ContactRows } from '../components/ContactRows.jsx';
import { LivingScene } from '../components/house/LivingScene.jsx';
import { PageHeader } from '../components/PageHeader.jsx';
import { useRouter } from '../lib/router.jsx';
import { Typed, useText } from '../lib/typing.jsx';

export function BioPage() {
  const { lang } = useRouter();
  const text = useText();
  const bio = bios[lang];

  return (
    <>
      <PageHeader title={text.bio} lead={bio.headline} scene={LivingScene} />

      <section className="band split" aria-labelledby="about">
        <h2 id="about"><Typed>{text.about}</Typed></h2>
        <div className="prose">
          {bio.paragraphs.map((paragraph) => (
            <p key={paragraph}><Typed>{paragraph}</Typed></p>
          ))}
        </div>
      </section>

      <section className="band" aria-labelledby="focus">
        <h2 id="focus"><Typed>{text.focus}</Typed></h2>
        <div className="columns">
          {bio.capabilities.map((capability) => (
            <article key={capability.title}>
              <h3>{capability.title}</h3>
              <p>{capability.description}</p>
              <ul>
                {capability.skills.map((skill) => (
                  <li key={skill}>
                    <bdi>{skill}</bdi>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="band split" aria-labelledby="experience">
        <h2 id="experience"><Typed>{text.experience}</Typed></h2>
        <ol className="stack">
          {bio.timeline.map((item) => (
            <li key={`${item.period}-${item.role}`}>
              <h3>
                {item.role}, <bdi>{item.organization}</bdi>
              </h3>
              <p className="muted">{item.period}</p>
              <p>{item.summary}</p>
            </li>
          ))}
        </ol>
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

      <section className="band" aria-labelledby="bio-contact">
        <h2 id="bio-contact"><Typed>{text.contact}</Typed></h2>
        <ContactRows />
      </section>
    </>
  );
}
