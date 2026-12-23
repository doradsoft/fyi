import { useState } from 'react';
import { posts, getAllPostTags } from '../data/posts.js';
import { PageHeader } from '../components/PageHeader.jsx';
import { PostList } from '../components/PostList.jsx';
import { TagFilter } from '../components/TagFilter.jsx';

export function BlogIndexPage() {
  const [selectedTag, setSelectedTag] = useState('All');
  const visiblePosts =
    selectedTag === 'All' ? posts : posts.filter((post) => post.tags.includes(selectedTag));

  return (
    <>
      <PageHeader
        title="Blog"
        lead="Notes on web performance, static site generation, SEO, AEO, and software engineering."
        copy={4}
      />
      <section className="band" aria-label="Blog posts">
        <TagFilter
          label="Filter posts by tag"
          tags={getAllPostTags()}
          itemCount={posts.length}
          selected={selectedTag}
          onSelect={setSelectedTag}
        />
        <PostList posts={visiblePosts} headingLevel="h2" />
        <p className="after-list">
          <a className="text-link" href="/rss.xml">
            RSS feed
          </a>
        </p>
      </section>
    </>
  );
}
