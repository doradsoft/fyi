import { site } from '../data/site.js';
import { bio } from '../data/bio.js';
import { projects } from '../data/projects.js';
import { posts } from '../data/posts.js';
import { ContactRows } from '../components/ContactRows.jsx';
import { Pad } from '../components/Pad.jsx';
import { PostList } from '../components/PostList.jsx';
import { ProjectList } from '../components/ProjectList.jsx';
import { Link } from '../lib/router.jsx';

export function HomePage() {
  const featuredProjects = projects.filter((project) => project.featured).slice(0, 3);
  const latestPosts = posts.slice(0, 3);

  return (
    <>
      <section className="band hero">
        <div className="hero-text">
          <p className="role">{site.author.role}</p>
          <h1>{site.name}</h1>
          <p className="lead">{bio.summary}</p>
          <div className="actions">
            <a className="button primary" href={`mailto:${site.author.email}`}>
              Get in touch
            </a>
            <Link className="button" to="/portfolio/">
              View portfolio
            </Link>
          </div>
        </div>
        <Pad />
      </section>

      <section id="contact" className="band split sheet-band tint-butter" aria-labelledby="contact-heading">
        <div className="section-title">
          <h2 id="contact-heading">Contact</h2>
          <Link className="text-link" to="/bio/">
            Read bio
          </Link>
        </div>
        <ContactRows />
      </section>

      <section className="band split sheet-band tint-blush" aria-labelledby="featured-portfolio-heading">
        <div className="section-title">
          <h2 id="featured-portfolio-heading">Portfolio</h2>
          <Link className="text-link" to="/portfolio/">
            All projects
          </Link>
        </div>
        <ProjectList projects={featuredProjects} />
      </section>

      <section className="band split sheet-band tint-apricot" aria-labelledby="latest-blog-heading">
        <div className="section-title">
          <h2 id="latest-blog-heading">Writing</h2>
          <Link className="text-link" to="/blog/">
            All posts
          </Link>
        </div>
        <PostList posts={latestPosts} />
      </section>
    </>
  );
}
