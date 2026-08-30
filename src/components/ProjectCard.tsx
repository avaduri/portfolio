import { Link } from 'react-router-dom';
import type { Project } from '../data/projects';

interface Props {
  project: Project;
}

export default function ProjectCard({ project }: Props) {
  return (
    <Link to={`/projects/${project.slug}`} className="card group block">
      {/* Image */}
      <div className="aspect-video img-placeholder relative overflow-hidden">
        {project.thumbnail ? (
          <img
            src={project.thumbnail}
            alt={project.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <span className="text-xs font-mono text-slate-400 absolute inset-0 flex items-center justify-center">
            [ image placeholder ]
          </span>
        )}
      </div>

      {/* Content */}
      <div className="p-5">
        <div className="flex items-start justify-between gap-3 mb-2">
          <h3 className="font-display font-semibold text-slate-900 text-base leading-snug group-hover:text-accent transition-colors">
            {project.title}
          </h3>
        </div>

        <p className="text-sm text-slate-500 leading-relaxed mb-4">{project.summary}</p>

        {/* Category */}
        <span className="tag-accent">{project.category}</span>

        {/* Tools */}
        <div className="mt-3 flex flex-wrap gap-1.5">
          {project.tools.map((tool) => (
            <span key={tool} className="tag">
              {tool}
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
}
