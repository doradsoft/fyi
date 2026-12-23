import { useState } from 'react';
import { posts, getAllPostTags } from '../data/posts.js';
import { Link } from '../lib/router.jsx';

export function BlogIndexPage() {
  const [selectedTag, setSelectedTag] = useState('All');
  const tags = ['All', ...getAllPostTags()];
  const visiblePosts =
    selectedTag === 'All'
      ? posts
      : posts.filter((post) => post.tags.includes(selectedTag));

  return (
    <>
      <header className="page-header">
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">Blog</span>
        </nav>
        <h1>Blog</h1>
        <p className="lead">
          Notes on web performance, static site generation, SEO, AEO, and software engineering.
        </p>
      </header>

      <section className="section" aria-label="Blog posts">
        <div className="filter-row">
          <div className="filter-bar" role="group" aria-label="Filter posts by tag">
            {tags.map((tag) => (
              <button
                key={tag}
                type="button"
                className={selectedTag === tag ? 'filter-button active' : 'filter-button'}
                onClick={() => setSelectedTag(tag)}
                aria-pressed={selectedTag === tag}
              >
                {tag}
              </button>
            ))}
          </div>
          <a className="text-link" href="/rss.xml">
            RSS Feed
          </a>
        </div>

        <div className="grid">
          {visiblePosts.map((post) => (
            <article key={post.slug} className="card">
              <p className="post-meta">
                <time dateTime={post.datePublished}>{post.datePublished}</time>
                {' · '}
                <span>{post.readingTime}</span>
              </p>
              <h2>
                <Link className="card-title-link" to={`/blog/${post.slug}/`}>
                  {post.title}
                </Link>
              </h2>
              <p className="card-body">{post.description}</p>
              <div className="card-footer">
                <div className="tags">
                  {post.tags.map((tag) => (
                    <span key={tag} className="tag">
                      {tag}
                    </span>
                  ))}
                </div>
                <Link className="text-link" to={`/blog/${post.slug}/`}>
                  Read article &rarr;
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
