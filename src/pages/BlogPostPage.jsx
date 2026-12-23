import { posts, getPostBySlug } from '../data/posts.js';
import { site } from '../data/site.js';
import { Link } from '../lib/router.jsx';
import { NotFoundPage } from './NotFoundPage.jsx';

export function BlogPostPage({ slug }) {
  const post = getPostBySlug(slug);
  if (!post) {
    return <NotFoundPage />;
  }

  const currentIndex = posts.findIndex((item) => item.slug === slug);
  const previousPost = currentIndex < posts.length - 1 ? posts[currentIndex + 1] : null;
  const nextPost = currentIndex > 0 ? posts[currentIndex - 1] : null;

  return (
    <article className="article">
      <header className="page-header">
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <span aria-hidden="true">/</span>
          <Link to="/blog/">Blog</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{post.title}</span>
        </nav>
        <p className="post-meta">
          <time dateTime={post.datePublished}>{post.datePublished}</time>
          {' · '}
          <span>{post.readingTime}</span>
          {post.dateModified !== post.datePublished && (
            <>
              {' · Updated '}
              <time dateTime={post.dateModified}>{post.dateModified}</time>
            </>
          )}
        </p>
        <h1>{post.title}</h1>
        <p className="lead">{post.description}</p>
        <div className="tags">
          {post.tags.map((tag) => (
            <span key={tag} className="tag">
              {tag}
            </span>
          ))}
        </div>
      </header>

      <div className="section prose">
        {post.blocks.map((block, index) => {
          if (block.type === 'heading') {
            return <h2 key={index}>{block.text}</h2>;
          }
          if (block.type === 'list') {
            return (
              <ul key={index}>
                {block.items.map((item, itemIndex) => (
                  <li key={itemIndex}>{item}</li>
                ))}
              </ul>
            );
          }
          if (block.type === 'callout') {
            return (
              <aside key={index} className="callout">
                {block.text}
              </aside>
            );
          }
          return <p key={index}>{block.text}</p>;
        })}
      </div>

      <aside className="section author-box" aria-label="About the author">
        <p className="label">Written by</p>
        <p className="author-name">
          <strong>{site.author.name}</strong> — {site.author.role}
        </p>
        <p className="card-body">
          Questions or thoughts? Email{' '}
          <a className="text-link" href={`mailto:${site.author.email}`}>
            {site.author.email}
          </a>{' '}
          or visit the <Link className="text-link" to="/bio/">bio page</Link>.
        </p>
      </aside>

      <nav className="section post-nav" aria-label="Post navigation">
        {previousPost ? (
          <Link className="card link-card" to={`/blog/${previousPost.slug}/`}>
            <span className="label">&larr; Previous</span>
            <span className="value">{previousPost.title}</span>
          </Link>
        ) : (
          <div />
        )}
        {nextPost ? (
          <Link className="card link-card align-right" to={`/blog/${nextPost.slug}/`}>
            <span className="label">Next &rarr;</span>
            <span className="value">{nextPost.title}</span>
          </Link>
        ) : (
          <div />
        )}
      </nav>
    </article>
  );
}
