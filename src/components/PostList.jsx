import { formatDate } from '../lib/date.js';
import { Link } from '../lib/router.jsx';

export function PostList({ posts, headingLevel: Heading = 'h3' }) {
  return (
    <ul className="rows">
      {posts.map((post) => (
        <li key={post.slug} className="row">
          <p className="row-meta">
            <time dateTime={post.datePublished}>{formatDate(post.datePublished)}</time>
            <span>{post.readingTime}</span>
          </p>
          <div>
            <Heading>
              <Link to={`/blog/${post.slug}/`}>{post.title}</Link>
            </Heading>
            <p>{post.description}</p>
            <p className="tags">{post.tags.join(', ')}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
