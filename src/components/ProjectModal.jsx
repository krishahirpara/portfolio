import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, ExternalLink, Github, Info, X } from 'lucide-react';
import ProjectVisual from './ProjectVisual';

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return undefined;

    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#0B1120]/65 backdrop-blur-sm"
          />

          {/* Modal panel */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-2xl dark:border-slate-800 dark:bg-[#111827]"
          >
            {/* Header visual */}
            <div className="relative h-48 shrink-0 overflow-hidden border-b border-slate-200 sm:h-56 dark:border-slate-800">
              <ProjectVisual project={project} />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200/90 bg-white/90 text-slate-700 shadow-sm backdrop-blur-sm transition-colors hover:bg-white hover:text-[#111827] dark:border-slate-700 dark:bg-[#0B1120]/90 dark:text-slate-200"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="subtle-scroll flex-1 overflow-y-auto p-6 sm:p-7">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-[#6366F1]/10 px-2.5 py-0.5 text-xs font-semibold text-[#4F46E5] dark:bg-[#6366F1]/20 dark:text-[#A5B4FC]">
                  {project.category}
                </span>
                <span className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-xs font-medium text-[#64748B] dark:border-slate-700 dark:bg-slate-800 dark:text-[#CBD5E1]">
                  {project.status}
                </span>
              </div>

              <h3
                id="project-modal-title"
                className="mt-3 font-display text-2xl font-bold text-[#101828] dark:text-[#F8FAFC]"
              >
                {project.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-[#475569] sm:text-base dark:text-[#CBD5E1]">
                {project.fullDescription}
              </p>

              {/* Tech Tags */}
              <div className="mt-5">
                <h4 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#64748B] dark:text-[#94A3B8]">
                  Technologies
                </h4>
                <div className="mt-2 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-slate-200 bg-[#F8FAFC] px-2.5 py-1 text-xs font-medium text-[#334155] dark:border-slate-700/80 dark:bg-[#0B1120] dark:text-[#CBD5E1]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Scope / Highlights */}
              {project.highlights?.length > 0 && (
                <div className="mt-6">
                  <h4 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#64748B] dark:text-[#94A3B8]">
                    {project.scopeLabel || 'Highlights'}
                  </h4>
                  <ul className="mt-2.5 space-y-2">
                    {project.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-[#334155] dark:text-[#CBD5E1]"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#6366F1] dark:text-[#A5B4FC]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Honest Disclaimer / Caption */}
              {(project.disclaimer || !project.image) && (
                <div className="mt-6 flex items-start gap-2.5 rounded-xl border border-slate-200/80 bg-[#F8FAFC] p-3.5 text-xs leading-relaxed text-[#64748B] dark:border-slate-800 dark:bg-[#0B1120]/80 dark:text-[#94A3B8]">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#6366F1]" aria-hidden="true" />
                  <div>
                    {!project.image && <p>{project.visualCaption}.</p>}
                    {project.disclaimer && (
                      <p className={!project.image ? 'mt-1' : ''}>{project.disclaimer}</p>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Footer actions */}
            <div className="flex shrink-0 flex-wrap items-center justify-end gap-2.5 border-t border-slate-200/80 bg-[#F8FAFC]/80 px-6 py-4 dark:border-slate-800 dark:bg-[#0B1120]/80">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#6366F1] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#5558E6]"
                >
                  <span>Live Preview</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}
              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#101828] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1E293B] dark:bg-[#6366F1] dark:hover:bg-[#5558E6]"
                >
                  <Github className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{project.isRepoExact ? 'View Repository' : 'Visit GitHub Profile'}</span>
                </a>
              )}
              <button
                type="button"
                onClick={onClose}
                className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-[#475569] transition-colors hover:text-[#111827] dark:border-slate-700 dark:bg-[#111827] dark:text-[#CBD5E1] dark:hover:text-white"
              >
                Close
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
