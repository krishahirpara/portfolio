import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { BarChart3, Database, FileSpreadsheet, Layers, Sparkles } from 'lucide-react';
import { skillCategories } from '../data/skills';
import { education } from '../data/education';

const pillars = [
  {
    id: 'python',
    title: 'Python & Libraries',
    tools: 'Python · Pandas · NumPy',
    focus: 'Data manipulation & preprocessing',
    icon: Layers,
  },
  {
    id: 'sql',
    title: 'SQL & Databases',
    tools: 'SQL · MySQL',
    focus: 'Structured querying & joins',
    icon: Database,
  },
  {
    id: 'bi',
    title: 'BI & Spreadsheets',
    tools: 'Power BI · Advanced Excel',
    focus: 'Dashboards, formulas & reporting',
    icon: FileSpreadsheet,
  },
  {
    id: 'eda',
    title: 'EDA & Visualization',
    tools: 'Data Cleaning · Matplotlib · Seaborn',
    focus: 'Patterns, trends & visual insights',
    icon: BarChart3,
  },
];

export default function AnalyticsOverview() {
  const [hoveredPillar, setHoveredPillar] = useState(null);

  const stats = useMemo(() => {
    const allSkills = skillCategories.flatMap((c) => c.skills);
    const total = allSkills.length;
    const familiarCount = allSkills.filter((s) => s.level === 'familiar').length;
    const learningCount = allSkills.filter((s) => s.level === 'learning').length;
    const byCategory = skillCategories.map((cat) => ({
      id: cat.id,
      title: cat.title,
      count: cat.skills.length,
      pct: Math.round((cat.skills.length / total) * 100),
    }));
    return { total, familiarCount, learningCount, byCategory };
  }, []);

  const edu = education[0];

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5 }}
      className="mb-10 grid gap-5 lg:grid-cols-12"
    >
      {/* Left: Verified Skill Mix Bar Chart (real counts, zero fake percentages) */}
      <div className="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs lg:col-span-5 dark:border-slate-800 dark:bg-[#111827]">
        <div>
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#4F46E5] dark:text-[#A5B4FC]">
              <BarChart3 className="h-3.5 w-3.5" aria-hidden="true" />
              Verified Skill Mix
            </span>
            <span className="rounded-full bg-slate-100 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#475569] dark:bg-slate-800 dark:text-[#CBD5E1]">
              {stats.total} skills listed
            </span>
          </div>

          <h3 className="mt-2 font-display text-lg font-bold text-[#101828] dark:text-[#F8FAFC]">
            Skill Distribution by Domain
          </h3>
          <p className="mt-1 text-xs leading-relaxed text-[#64748B] dark:text-[#94A3B8]">
            Exact count of skills listed across this portfolio—{stats.familiarCount} with working knowledge and {stats.learningCount} actively being learned.
          </p>

          {/* Animated horizontal distribution bars */}
          <div className="mt-5 space-y-3.5">
            {stats.byCategory.map((cat, idx) => (
              <div key={cat.id}>
                <div className="mb-1 flex items-center justify-between text-xs">
                  <span className="font-medium text-[#1E293B] dark:text-[#E2E8F0]">
                    {cat.title}
                  </span>
                  <span className="font-mono font-semibold text-[#4F46E5] dark:text-[#A5B4FC]">
                    {cat.count} {cat.count === 1 ? 'skill' : 'skills'}
                  </span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                  <motion.div
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.75, delay: 0.1 + idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
                    style={{ width: `${cat.pct}%`, transformOrigin: 'left' }}
                    className={`h-full rounded-full ${
                      idx === 0
                        ? 'bg-[#3B82F6]'
                        : idx === 1
                        ? 'bg-gradient-to-r from-[#6366F1] to-[#8B5CF6]'
                        : 'bg-emerald-500'
                    }`}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Verified Academic & Dataset KPI Strip */}
        <div className="mt-6 grid grid-cols-3 gap-2 border-t border-slate-100 pt-4 dark:border-slate-800">
          <div className="rounded-xl bg-[#F8FAFC] p-2.5 text-center dark:bg-[#0B1120]">
            <p className="font-display text-base font-extrabold text-[#101828] dark:text-[#F8FAFC]">
              {edu.cgpa}
            </p>
            <p className="text-[10px] font-medium text-[#64748B] dark:text-[#94A3B8]">
              BCA CGPA
            </p>
          </div>
          <div className="rounded-xl bg-[#F8FAFC] p-2.5 text-center dark:bg-[#0B1120]">
            <p className="font-display text-base font-extrabold text-[#4F46E5] dark:text-[#A5B4FC]">
              ~20k
            </p>
            <p className="text-[10px] font-medium text-[#64748B] dark:text-[#94A3B8]">
              Rows Analyzed
            </p>
          </div>
          <div className="rounded-xl bg-[#F8FAFC] p-2.5 text-center dark:bg-[#0B1120]">
            <p className="font-display text-base font-extrabold text-[#101828] dark:text-[#F8FAFC]">
              Feb &apos;27
            </p>
            <p className="text-[10px] font-medium text-[#64748B] dark:text-[#94A3B8]">
              Est. Course End
            </p>
          </div>
        </div>
      </div>

      {/* Right: 4-Pillar Data Analytics Toolkit Matrix */}
      <div className="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs lg:col-span-7 dark:border-slate-800 dark:bg-[#111827]">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#4F46E5] dark:text-[#A5B4FC]">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              Recruiter Toolkit View
            </span>
            <h3 className="mt-1.5 font-display text-lg font-bold text-[#101828] dark:text-[#F8FAFC]">
              Core Data Analytics Pillars
            </h3>
          </div>
          <span className="rounded-full border border-[#6366F1]/25 bg-[#6366F1]/10 px-3 py-1 text-[11px] font-semibold text-[#4F46E5] dark:text-[#A5B4FC]">
            Actively Building
          </span>
        </div>

        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            const isHovered = hoveredPillar === pillar.id;
            return (
              <motion.div
                key={pillar.id}
                onMouseEnter={() => setHoveredPillar(pillar.id)}
                onMouseLeave={() => setHoveredPillar(null)}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className={`rounded-xl border p-4 transition-all ${
                  isHovered
                    ? 'border-[#6366F1]/50 bg-[#6366F1]/[0.05] shadow-xs dark:border-[#6366F1]/55 dark:bg-[#6366F1]/12'
                    : 'border-slate-200/80 bg-[#F8FAFC] dark:border-slate-800 dark:bg-[#0B1120]/80'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-[#6366F1]/15 to-[#3B82F6]/15 text-[#4F46E5] dark:from-[#6366F1]/25 dark:to-[#3B82F6]/20 dark:text-[#A5B4FC]">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <h4 className="font-display text-sm font-bold text-[#101828] dark:text-[#F8FAFC]">
                    {pillar.title}
                  </h4>
                </div>
                <p className="mt-2.5 font-mono text-xs font-semibold text-[#4F46E5] dark:text-[#A5B4FC]">
                  {pillar.tools}
                </p>
                <p className="mt-1 text-xs text-[#64748B] dark:text-[#94A3B8]">
                  {pillar.focus}
                </p>
              </motion.div>
            );
          })}
        </div>

        <p className="mt-4 text-[11px] text-[#64748B] dark:text-[#94A3B8]">
          Hover any pillar above or use the filter tabs below to inspect individual working-knowledge and learning skills.
        </p>
      </div>
    </motion.div>
  );
}
