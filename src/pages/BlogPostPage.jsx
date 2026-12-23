import { posts, getPostBySlug } from '../data/posts.js';
import { site } from '../data/site.js';
import { PageHeader } from '../components/PageHeader.jsx';
import { formatDate } from '../lib/date.js';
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
    <article>
      <PageHeader
        title={post.title}
        lead={post.description}
        copy={4}
        trail={[{ label: 'Blog', path: '/blog/' }]}
      >
        <p className="row-meta">
          <time dateTime={post.datePublished}>{formatDate(post.datePublished)}</time>
          <span>{post.readingTime}</span>
          {post.dateModified !== post.datePublished && (
            <span>
              Updated <time dateTime={post.dateModified}>{formatDate(post.dateModified)}</time>
            </span>
          )}
        </p>
      </PageHeader>

      <div className="band article-body">
        <div className="prose">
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
        <aside className="author" aria-label="About the author">
          <p>
            Written by <strong>{site.author.name}</strong>, {site.author.role}
          </p>
          <p>
            Questions or thoughts? Email{' '}
            <a className="text-link" href={`mailto:${site.author.email}`}>
              {site.author.email}
            </a>{' '}
            or visit the{' '}
            <Link className="text-link" to="/bio/">
              bio page
            </Link>
            .
          </p>
        </aside>
      </div>

      <nav className="band post-nav" aria-label="Post navigation">
        {previousPost && (
          <Link to={`/blog/${previousPost.slug}/`}>
            <span>Previous</span>
            <strong>{previousPost.title}</strong>
          </Link>
        )}
        {nextPost && (
          <Link className="next" to={`/blog/${nextPost.slug}/`}>
            <span>Next</span>
            <strong>{nextPost.title}</strong>
          </Link>
        )}
      </nav>
    </article>
  );
}
