import React from 'react';
import { ArrowUpRight, Github } from 'lucide-react';
import ProjectVisual from './ProjectVisual';
import Tilt3DCard from './Tilt3DCard';

export default function ProjectCard({ project, onViewDetails }) {
  return (
    <Tilt3DCard maxTilt={5}>
      <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-xs transition-all duration-300 hover:border-[#6366F1]/40 hover:shadow-[0_18px_42px_rgba(16,24,40,0.09)] dark:border-slate-800 dark:bg-[#111827] dark:hover:border-[#6366F1]/45 dark:hover:shadow-[0_18px_42px_rgba(0,0,0,0.4)]">
      {/* Visual header */}
      <button
        type="button"
        onClick={() => onViewDetails(project)}
        aria-label={`View details for ${project.title}`}
        className="relative aspect-[16/10] w-full overflow-hidden border-b border-slate-100 text-left focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#6366F1] dark:border-slate-800"
      >
        <div className="h-full w-full transition-transform duration-500 group-hover:scale-[1.03]">
          <ProjectVisual project={project} />
        </div>
      </button>

      {/* Content */}
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#4F46E5] dark:text-[#A5B4FC]">
            {project.category}
          </span>
          <span className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-[10px] font-medium text-[#64748B] dark:border-slate-700/80 dark:bg-slate-800/70 dark:text-[#CBD5E1]">
            {project.status}
          </span>
        </div>

        <h3 className="mt-2.5 font-display text-lg font-bold leading-snug text-[#101828] transition-colors group-hover:text-[#4F46E5] dark:text-[#F8FAFC] dark:group-hover:text-[#A5B4FC]">
          {project.title}
        </h3>

        <p className="mt-2 line-clamp-3 flex-1 text-sm leading-relaxed text-[#64748B] dark:text-[#94A3B8]">
          {project.shortDescription}
        </p>

        {/* Tech Tags */}
        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-md border border-slate-200/80 bg-[#F8FAFC] px-2 py-0.5 text-[11px] font-medium text-[#475569] dark:border-slate-700/80 dark:bg-[#0B1120] dark:text-[#CBD5E1]"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Actions */}
        <div className="mt-5 flex items-center gap-2.5 border-t border-slate-100 pt-4 dark:border-slate-800">
          <button
            type="button"
            onClick={() => onViewDetails(project)}
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#101828] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1E293B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6366F1] dark:bg-[#6366F1] dark:hover:bg-[#5558E6]"
          >
            <span>View Project</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>

          {project.repoUrl && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              title={project.isRepoExact ? 'View GitHub repository' : 'Visit GitHub profile'}
              aria-label={`${project.isRepoExact ? 'GitHub repository' : 'GitHub profile'} for ${project.title}`}
              className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-[#334155] transition-colors hover:border-[#6366F1]/40 hover:text-[#4F46E5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6366F1] dark:border-slate-700/80 dark:bg-[#0B1120] dark:text-[#CBD5E1] dark:hover:border-[#6366F1]/50 dark:hover:text-[#A5B4FC]"
            >
              <Github className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{project.isRepoExact ? 'Code' : 'GitHub'}</span>
            </a>
          )}
        </div>
      </div>
      </article>
    </Tilt3DCard>
  );
}
