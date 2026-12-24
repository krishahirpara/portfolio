import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  BarChart3,
  Code2,
  Database,
  FileSpreadsheet,
  GitBranch,
  Github,
  Globe,
  Layers,
  LineChart,
  PieChart,
  SearchCheck,
  ShoppingBag,
  Sparkles,
  Terminal,
  Wrench,
} from 'lucide-react';
import SectionHeading from './SectionHeading';
import AnalyticsOverview from './AnalyticsOverview';
import { skillCategories, skillLevelMeta } from '../data/skills';

const analyticsTickerItems = [
  'Python',
  'SQL',
  'Advanced Excel',
  'Power BI',
  'Pandas',
  'NumPy',
  'Matplotlib',
  'Seaborn',
  'Data Cleaning',
  'Exploratory Data Analysis',
  'Data Visualization',
];

const categoryIcons = {
  Code2,
  BarChart3,
  Wrench,
};

const skillIcons = {
  Python: Terminal,
  HTML5: Globe,
  CSS3: Layers,
  JavaScript: Code2,
  PHP: Code2,
  MySQL: Database,
  SQL: Database,
  'Advanced Excel': FileSpreadsheet,
  'Power BI': PieChart,
  Pandas: Database,
  NumPy: BarChart3,
  Matplotlib: LineChart,
  Seaborn: BarChart3,
  'Data Cleaning': Sparkles,
  'Exploratory Data Analysis': SearchCheck,
  'Data Visualization': LineChart,
  Shopify: ShoppingBag,
  Git: GitBranch,
  GitHub: Github,
};

export default function Skills() {
  const [filter, setFilter] = useState('all'); // 'all' | 'familiar' | 'learning'

  return (
    <section
      id="skills"
      className="relative border-y border-slate-200/70 bg-[#F8FAFC] py-20 sm:py-24 dark:border-slate-800/70 dark:bg-[#0B1120]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Capabilities"
          title="My Technical Skills"
          subtitle="An honest overview organized by domain and current proficiency level — separated into working knowledge and areas I am actively learning."
        />

        {/* Visible Recruiter Data Analytics Overview */}
        <AnalyticsOverview />

        {/* Proficiency Filter & Legend */}
        <div className="mb-10 flex flex-col items-center justify-between gap-4 sm:flex-row">
          <div
            role="tablist"
            aria-label="Filter skills by learning stage"
            className="inline-flex rounded-xl border border-slate-200 bg-white p-1 shadow-xs dark:border-slate-800 dark:bg-[#111827]"
          >
            {[
              { id: 'all', label: 'All Skills' },
              { id: 'familiar', label: 'Working Knowledge' },
              { id: 'learning', label: 'Currently Learning' },
            ].map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(tab.id)}
                  className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-all sm:text-sm ${
                    active
                      ? 'bg-[#101828] text-white shadow-xs dark:bg-[#6366F1]'
                      : 'text-[#64748B] hover:text-[#111827] dark:text-[#94A3B8] dark:hover:text-[#F8FAFC]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 text-xs text-[#64748B] dark:text-[#94A3B8]">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true" />
              {skillLevelMeta.familiar.label}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#6366F1] opacity-65" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#6366F1]" />
              </span>
              {skillLevelMeta.learning.label}
            </span>
          </div>
        </div>

        {/* Category Cards */}
        <div className="space-y-8">
          {skillCategories.map((category, catIdx) => {
            const CatIcon = categoryIcons[category.icon] || Code2;
            const filteredSkills =
              filter === 'all'
                ? category.skills
                : category.skills.filter((s) => s.level === filter);

            if (!filteredSkills.length) return null;

            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: catIdx * 0.06 }}
                className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs sm:p-7 dark:border-slate-800 dark:bg-[#111827]"
              >
                <div className="flex flex-col gap-3 border-b border-slate-100 pb-5 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800">
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#6366F1]/10 text-[#4F46E5] dark:bg-[#6366F1]/20 dark:text-[#A5B4FC]">
                      <CatIcon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-bold text-[#101828] dark:text-[#F8FAFC]">
                        {category.title}
                      </h3>
                      <p className="mt-0.5 text-sm text-[#64748B] dark:text-[#94A3B8]">
                        {category.description}
                      </p>
                    </div>
                  </div>
                  <span className="self-start rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-[#64748B] sm:self-center dark:border-slate-700/80 dark:bg-slate-800/70 dark:text-[#CBD5E1]">
                    {filteredSkills.length} {filteredSkills.length === 1 ? 'skill' : 'skills'}
                  </span>
                </div>

                <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {filteredSkills.map((skill, sIdx) => {
                    const Icon = skillIcons[skill.name] || Code2;
                    const isFamiliar = skill.level === 'familiar';
                    return (
                      <motion.div
                        key={skill.name}
                        layout
                        initial={{ opacity: 0, y: 12 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.15 }}
                        transition={{ duration: 0.35, delay: Math.min(sIdx * 0.035, 0.25) }}
                        whileHover={{ y: -3, scale: 1.015 }}
                        className="group flex items-start gap-3 rounded-xl border border-slate-200/80 bg-[#F8FAFC]/80 p-3.5 transition-colors hover:border-[#6366F1]/35 hover:bg-white hover:shadow-xs dark:border-slate-800 dark:bg-[#0B1120]/70 dark:hover:border-[#6366F1]/40 dark:hover:bg-[#0F172A]"
                      >
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200/80 bg-white text-[#475569] transition-colors group-hover:text-[#4F46E5] dark:border-slate-700/80 dark:bg-[#111827] dark:text-[#94A3B8] dark:group-hover:text-[#A5B4FC]">
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-2">
                            <span className="truncate font-display text-sm font-semibold text-[#111827] dark:text-[#F8FAFC]">
                              {skill.name}
                            </span>
                            <span
                              title={skillLevelMeta[skill.level].label}
                              className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                                isFamiliar
                                  ? 'bg-emerald-500/10 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300'
                                  : 'bg-[#6366F1]/10 text-[#4F46E5] dark:bg-[#6366F1]/20 dark:text-[#A5B4FC]'
                              }`}
                            >
                              {isFamiliar ? 'Working' : 'Learning'}
                            </span>
                          </div>
                          <p className="mt-0.5 text-xs text-[#64748B] dark:text-[#94A3B8]">
                            {skill.note}
                          </p>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Subtle flowing analytics learning concepts strip */}
        <div
          className="relative mt-10 overflow-hidden rounded-xl border border-slate-200/80 bg-white/80 py-3 dark:border-slate-800 dark:bg-[#111827]/70 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]"
          aria-label="Data analytics concepts currently being learned"
        >
          <div className="animate-ticker flex items-center gap-6 pr-6">
            {[...analyticsTickerItems, ...analyticsTickerItems].map((topic, idx) => (
              <span
                key={`${topic}-${idx}`}
                className="inline-flex shrink-0 items-center gap-2 text-xs font-semibold tracking-wide text-[#475569] dark:text-[#CBD5E1]"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-[#6366F1] to-[#3B82F6]" aria-hidden="true" />
                {topic}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
