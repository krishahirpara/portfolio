import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, BarChart3, Database, LineChart, Sparkles } from 'lucide-react';
import SectionHeading from './SectionHeading';
import ProjectCard from './ProjectCard';
import ProjectModal from './ProjectModal';
import ProjectVisual from './ProjectVisual';
import { projects, projectCategories } from '../data/projects';

const analyticsPipeline = [
  { label: 'Dataset', value: '~20,000 rows', icon: Database },
  { label: 'Preparation', value: 'Exploration & Preprocessing', icon: Sparkles },
  { label: 'Analysis', value: 'Variable Relationships (EDA)', icon: BarChart3 },
  { label: 'Modeling', value: 'Linear Regression', icon: LineChart },
];

export default function Projects() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeProject, setActiveProject] = useState(null);

  const visibleProjects =
    selectedCategory === 'All'
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  const spotlightProject = projects.find((p) => p.id === 'exam-score-prediction');

  return (
    <section
      id="projects"
      className="relative border-y border-slate-200/70 bg-[#F8FAFC] py-20 sm:py-24 dark:border-slate-800/70 dark:bg-[#0B1120]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Portfolio"
          title="Featured Projects"
          subtitle="Some of the projects I've worked on and developed."
        />

        {/* Visible Data Analytics Case Study Spotlight */}
        {spotlightProject && (
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="mb-10 overflow-hidden rounded-3xl border border-[#6366F1]/25 bg-white shadow-[0_16px_44px_rgba(16,24,40,0.06)] dark:border-[#6366F1]/35 dark:bg-[#111827] dark:shadow-[0_16px_44px_rgba(0,0,0,0.35)]"
          >
            <div className="grid items-stretch lg:grid-cols-12">
              <div className="relative min-h-[220px] border-b border-slate-100 lg:col-span-5 lg:border-b-0 lg:border-r dark:border-slate-800">
                <ProjectVisual project={spotlightProject} />
              </div>
              <div className="flex flex-col justify-between p-6 sm:p-7 lg:col-span-7">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#6366F1]/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#4F46E5] dark:bg-[#6366F1]/20 dark:text-[#A5B4FC]">
                      <BarChart3 className="h-3.5 w-3.5" aria-hidden="true" />
                      Data Analytics Spotlight
                    </span>
                    <span className="font-mono text-xs font-semibold text-[#64748B] dark:text-[#94A3B8]">
                      Python · Pandas · Scikit-learn
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-xl font-bold text-[#101828] sm:text-2xl dark:text-[#F8FAFC]">
                    {spotlightProject.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#64748B] dark:text-[#94A3B8]">
                    {spotlightProject.fullDescription}
                  </p>

                  {/* Visible 4-stage analytical workflow */}
                  <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                    {analyticsPipeline.map((step) => {
                      const StepIcon = step.icon;
                      return (
                        <div
                          key={step.label}
                          className="rounded-xl border border-slate-200/80 bg-[#F8FAFC] p-2.5 dark:border-slate-800 dark:bg-[#0B1120]"
                        >
                          <div className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider text-[#64748B] dark:text-[#94A3B8]">
                            <StepIcon className="h-3 w-3 text-[#6366F1]" aria-hidden="true" />
                            <span>{step.label}</span>
                          </div>
                          <p className="mt-1 text-xs font-bold text-[#101828] dark:text-[#F8FAFC]">
                            {step.value}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4 dark:border-slate-800">
                  <span className="text-[11px] text-[#64748B] dark:text-[#94A3B8]">
                    Conceptual visual preview — no invented model accuracy claimed.
                  </span>
                  <button
                    type="button"
                    onClick={() => setActiveProject(spotlightProject)}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#101828] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1E293B] dark:bg-[#6366F1] dark:hover:bg-[#5558E6]"
                  >
                    <span>Inspect Case Study</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Category Filter Tabs */}
        <div className="mb-10 flex flex-wrap justify-center gap-2">
          {projectCategories.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`rounded-full border px-4 py-1.5 text-xs font-semibold transition-all sm:text-sm ${
                  active
                    ? 'border-[#101828] bg-[#101828] text-white shadow-xs dark:border-[#6366F1] dark:bg-[#6366F1]'
                    : 'border-slate-200 bg-white text-[#64748B] hover:border-[#6366F1]/40 hover:text-[#111827] dark:border-slate-800 dark:bg-[#111827] dark:text-[#94A3B8] dark:hover:border-[#6366F1]/40 dark:hover:text-[#F8FAFC]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Project Cards Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleProjects.map((project, idx) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={idx}
              onViewDetails={setActiveProject}
            />
          ))}
        </div>

        <p className="mt-8 text-center text-xs text-[#64748B] dark:text-[#94A3B8]">
          Project cards currently use conceptual illustrations instead of fake screenshots. Actual screenshots and direct repository links can be updated in{' '}
          <code className="font-mono text-[#4F46E5] dark:text-[#A5B4FC]">src/data/projects.js</code>.
        </p>
      </div>

      <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />
    </section>
  );
}
