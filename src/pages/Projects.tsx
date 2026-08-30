import { useState } from 'react';
import { projects, getCategories, type ProjectCategory } from '../data/projects';
import ProjectCard from '../components/ProjectCard';
import SectionHeader from '../components/SectionHeader';

export default function Projects() {
  const categories = getCategories();
  const [activeCategory, setActiveCategory] = useState<ProjectCategory | 'All'>('All');

  const filtered =
    activeCategory === 'All'
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <main className="page-container fade-in">
      <SectionHeader
        label="Portfolio"
        title="Projects"
        subtitle="Engineering, research, and design work — organized by category."
      />

      {/* Category Filter */}
      <div className="flex flex-wrap gap-2 mb-10">
        <button
          onClick={() => setActiveCategory('All')}
          className={`px-3 py-1.5 rounded text-sm font-sans transition-colors ${
            activeCategory === 'All'
              ? 'bg-accent text-white'
              : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
          }`}
        >
          All
        </button>
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-3 py-1.5 rounded text-sm font-sans transition-colors ${
              activeCategory === cat
                ? 'bg-accent text-white'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 stagger-children">
        {filtered.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="text-slate-400 text-sm font-mono py-12 text-center">
          No projects in this category yet.
        </p>
      )}
    </main>
  );
}
