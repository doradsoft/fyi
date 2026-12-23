import { formatDate, localize } from '../lib/i18n.js';
import { Link, useRouter } from '../lib/router.jsx';
import { Typed } from '../lib/typing.jsx';

export function PostList({ posts, headingLevel: Heading = 'h3' }) {
  const { lang } = useRouter();

  return (
    <ul className="rows">
      {posts
        .map((post) => localize(post, lang))
        .map((post) => (
          <li key={post.slug} className="row">
            <div>
              <Heading>
                <Link to={`/blog/${post.slug}/`}>
                  <Typed>{post.title}</Typed>
                </Link>
              </Heading>
            </div>
            <div>
              <p>
                <Typed>{post.description}</Typed>
              </p>
              <p className="row-links muted">
                <time dateTime={post.datePublished}>{formatDate(post.datePublished, lang)}</time>
                <span>{post.readingTime}</span>
              </p>
            </div>
          </li>
        ))}
    </ul>
  );
}
