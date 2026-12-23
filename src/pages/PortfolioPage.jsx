import { useState } from 'react';
import { getAllProjectTags, projects } from '../data/projects.js';
import { WorkScene } from '../components/house/WorkScene.jsx';
import { PageHeader } from '../components/PageHeader.jsx';
import { ProjectList } from '../components/ProjectList.jsx';
import { TagFilter } from '../components/TagFilter.jsx';
import { useText } from '../lib/typing.jsx';

export function PortfolioPage() {
  const text = useText();
  const [selectedTag, setSelectedTag] = useState('All');
  const visible =
    selectedTag === 'All' ? projects : projects.filter((project) => project.tags.includes(selectedTag));

  return (
    <>
      <PageHeader title={text.portfolio} lead={text.portfolioLead} scene={WorkScene} />
      <section className="band" aria-label={text.portfolio}>
        <TagFilter
          label={text.filterProjects}
          allLabel={text.all}
          tags={getAllProjectTags()}
          itemCount={projects.length}
          selected={selectedTag}
          onSelect={setSelectedTag}
        />
        <ProjectList projects={visible} headingLevel="h2" />
      </section>
    </>
  );
}
