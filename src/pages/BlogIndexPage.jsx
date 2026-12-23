import { useState } from 'react';
import { getAllPostTags, posts } from '../data/posts.js';
import { StudyScene } from '../components/house/StudyScene.jsx';
import { PageHeader } from '../components/PageHeader.jsx';
import { PostList } from '../components/PostList.jsx';
import { TagFilter } from '../components/TagFilter.jsx';
import { useText } from '../lib/typing.jsx';

export function BlogIndexPage() {
  const text = useText();
  const [selectedTag, setSelectedTag] = useState('All');
  const visible =
    selectedTag === 'All' ? posts : posts.filter((post) => post.tags.includes(selectedTag));

  return (
    <>
      <PageHeader title={text.blog} lead={text.blogLead} scene={StudyScene} />
      <section className="band" aria-label={text.blog}>
        <TagFilter
          label={text.filterPosts}
          allLabel={text.all}
          tags={getAllPostTags()}
          itemCount={posts.length}
          selected={selectedTag}
          onSelect={setSelectedTag}
        />
        <PostList posts={visible} headingLevel="h2" />
        <p className="after-list">
          <a className="text-link" href="/rss.xml">
            {text.rss}
          </a>
        </p>
      </section>
    </>
  );
}
