import { projects } from '../data/projects.js';
import { posts } from '../data/posts.js';
import { ContactRows } from '../components/ContactRows.jsx';
import { Hero } from '../components/Hero.jsx';
import { PostList } from '../components/PostList.jsx';
import { ProjectList } from '../components/ProjectList.jsx';
import { Link, useRouter } from '../lib/router.jsx';
import { Typed, useText } from '../lib/typing.jsx';

function Section({ id, title, link, children }) {
  return (
    <section className="band" aria-labelledby={id}>
      <div className="section-title">
        <h2 id={id}>
          <Typed>{title}</Typed>
        </h2>
        <Link className="text-link" to={link.to}>
          {link.label}
        </Link>
      </div>
      {children}
    </section>
  );
}

export function HomePage() {
  const { lang } = useRouter();
  const text = useText();

  return (
    <>
      <Hero key={lang} />
      <Section
        id="portfolio"
        title={text.portfolio}
        link={{ to: '/portfolio/', label: text.allProjects }}
      >
        <ProjectList projects={projects.filter((project) => project.featured)} />
      </Section>
      <Section id="writing" title={text.writing} link={{ to: '/blog/', label: text.allPosts }}>
        <PostList posts={posts.slice(0, 3)} />
      </Section>
      <Section id="contact" title={text.contact} link={{ to: '/bio/', label: text.readBio }}>
        <ContactRows />
      </Section>
    </>
  );
}
