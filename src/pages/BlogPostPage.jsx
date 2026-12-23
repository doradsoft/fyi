import { posts as allPosts, getPostBySlug } from '../data/posts.js';
import { site } from '../data/site.js';
import { formatDate, localize } from '../lib/i18n.js';
import { Link, useRouter } from '../lib/router.jsx';
import { useText } from '../lib/typing.jsx';
import { NotFoundPage } from './NotFoundPage.jsx';

export function BlogPostPage({ slug }) {
  const { lang } = useRouter();
  const text = useText();
  const entry = getPostBySlug(slug);
  if (!entry) {
    return <NotFoundPage />;
  }

  const post = localize(entry, lang);
  const posts = allPosts.map((item) => localize(item, lang));
  const currentIndex = posts.findIndex((item) => item.slug === slug);
  const previousPost = currentIndex < posts.length - 1 ? posts[currentIndex + 1] : null;
  const nextPost = currentIndex > 0 ? posts[currentIndex - 1] : null;

  return (
    <article>
      <header className="post-header">
        <nav className="breadcrumbs" aria-label={text.breadcrumb}>
          <Link to="/">{text.home}</Link>
          <Link to="/blog/">{text.blog}</Link>
        </nav>
        <h1>{post.title}</h1>
        <p className="lead">{post.description}</p>
        <p className="row-links muted">
          <time dateTime={post.datePublished}>{formatDate(post.datePublished, lang)}</time>
          <span>{post.readingTime}</span>
          {post.dateModified !== post.datePublished && (
            <span>
              {text.updated}{' '}
              <time dateTime={post.dateModified}>{formatDate(post.dateModified, lang)}</time>
            </span>
          )}
        </p>
      </header>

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
        <aside className="author">
          <p>
            {text.writtenBy}{' '}
            <Link className="text-link" to="/bio/">
              {text.firstName} {text.lastName}
            </Link>
          </p>
          <p>
            {text.postContact}{' '}
            <a className="text-link" href={`mailto:${site.author.email}`}>
              <bdi>{site.author.email}</bdi>
            </a>
          </p>
        </aside>
      </div>

      <nav className="band post-nav" aria-label={text.blog}>
        {previousPost && (
          <Link to={`/blog/${previousPost.slug}/`}>
            <span>{text.previous}</span>
            <strong>{previousPost.title}</strong>
          </Link>
        )}
        {nextPost && (
          <Link className="next" to={`/blog/${nextPost.slug}/`}>
            <span>{text.next}</span>
            <strong>{nextPost.title}</strong>
          </Link>
        )}
      </nav>
    </article>
  );
}
