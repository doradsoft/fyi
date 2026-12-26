import { useState } from 'react';
import { getPosts, getPostTags } from '../data/posts.js';
import { StudyScene } from '../components/house/StudyScene.jsx';
import { PageHeader } from '../components/PageHeader.jsx';
import { PostList } from '../components/PostList.jsx';
import { TagFilter } from '../components/TagFilter.jsx';
import { useRouter } from '../lib/router.jsx';
import { useText } from '../lib/typing.jsx';

export function BlogIndexPage() {
  const { lang } = useRouter();
  const text = useText();
  const posts = getPosts(lang);
  const tags = getPostTags(lang);
  const [selectedTag, setSelectedTag] = useState('All');
  // Each language has its own tags, so a switch drops the filter.
  const activeTag = tags.includes(selectedTag) ? selectedTag : 'All';
  const visible =
    activeTag === 'All' ? posts : posts.filter((post) => post.tags.includes(activeTag));

  return (
    <>
      <PageHeader title={text.blog} lead={text.blogLead} scene={StudyScene} />
      <section className="band" aria-label={text.blog}>
        <TagFilter
          label={text.filterPosts}
          allLabel={text.all}
          tags={tags}
          itemCount={posts.length}
          selected={activeTag}
          onSelect={setSelectedTag}
        />
        <PostList posts={visible} headingLevel="h2" />
        <p className="after-list">
          <a className="text-link" href={text.rssPath}>
            {text.rss}
          </a>
        </p>
      </section>
    </>
  );
}
