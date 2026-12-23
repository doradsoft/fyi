import { useState } from 'react';
import { projects, getAllProjectTags } from '../data/projects.js';
import { PageHeader } from '../components/PageHeader.jsx';
import { ProjectList } from '../components/ProjectList.jsx';
import { TagFilter } from '../components/TagFilter.jsx';

export function PortfolioPage() {
  const [selectedTag, setSelectedTag] = useState('All');
  const visibleProjects =
    selectedTag === 'All'
      ? projects
      : projects.filter((project) => project.tags.includes(selectedTag));

  return (
    <>
      <PageHeader
        title="Portfolio"
        lead="Selected software engineering projects, web applications, and open-source tools."
        copy={3}
      />
      <section className="band" aria-label="Project list">
        <TagFilter
          label="Filter projects by tag"
          tags={getAllProjectTags()}
          itemCount={projects.length}
          selected={selectedTag}
          onSelect={setSelectedTag}
        />
        <ProjectList projects={visibleProjects} headingLevel="h2" detailed />
      </section>
    </>
  );
}
