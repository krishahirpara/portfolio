import React from 'react';
import { motion } from 'framer-motion';
import { Database, Filter, LineChart, SearchCheck } from 'lucide-react';

const stages = [
  {
    id: 'collect',
    step: '01',
    title: 'Data Collection',
    detail: 'Structured tables & raw datasets',
    icon: Database,
  },
  {
    id: 'clean',
    step: '02',
    title: 'Data Cleaning',
    detail: 'Preprocessing & handling gaps',
    icon: Filter,
  },
  {
    id: 'explore',
    step: '03',
    title: 'Exploratory Analysis',
    detail: 'Patterns, trends & correlations',
    icon: SearchCheck,
  },
  {
    id: 'visualize',
    step: '04',
    title: 'Visualization',
    detail: 'Charts & clear decision insights',
    icon: LineChart,
  },
];

export default function AnalyticsWorkflow() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.55 }}
      className="mt-14 rounded-2xl border border-slate-200/90 bg-[#F8FAFC] p-6 sm:p-7 dark:border-slate-800 dark:bg-[#111827]"
    >
      <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
        <div>
          <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#4F46E5] dark:text-[#A5B4FC]">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#6366F1] opacity-70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#6366F1]" />
            </span>
            Conceptual Analytics Workflow
          </span>
          <h3 className="mt-1 font-display text-lg font-bold text-[#101828] dark:text-[#F8FAFC]">
            How I Approach Turning Data Into Insights
          </h3>
        </div>
        <span className="text-xs font-medium text-[#64748B] dark:text-[#94A3B8]">
          Core learning framework
        </span>
      </div>

      {/* Pipeline container with animated flow connector on desktop */}
      <div className="relative mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {/* Flowing hairline connector behind cards on lg+ */}
        <div
          className="pointer-events-none absolute left-10 right-10 top-10 hidden h-px overflow-hidden bg-slate-200 lg:block dark:bg-slate-800"
          aria-hidden="true"
        >
          <motion.div
            className="h-full w-1/3 bg-gradient-to-r from-transparent via-[#6366F1] to-transparent"
            animate={{ x: ['-100%', '400%'] }}
            transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut', repeatDelay: 0.6 }}
          />
        </div>

        {stages.map((stage, idx) => {
          const Icon = stage.icon;
          return (
            <motion.div
              key={stage.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: idx * 0.1 }}
              whileHover={{ y: -3 }}
              className="group relative flex flex-col rounded-xl border border-slate-200/80 bg-white p-4 shadow-xs transition-colors hover:border-[#6366F1]/40 dark:border-slate-800 dark:bg-[#0B1120] dark:hover:border-[#6366F1]/45"
            >
              <div className="flex items-center justify-between">
                <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#6366F1]/12 to-[#3B82F6]/12 text-[#4F46E5] transition-transform duration-200 group-hover:scale-105 dark:from-[#6366F1]/25 dark:to-[#3B82F6]/20 dark:text-[#A5B4FC]">
                  <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                </div>
                <span className="font-mono text-xs font-semibold text-slate-400 dark:text-slate-500">
                  {stage.step}
                </span>
              </div>

              <h4 className="mt-3.5 font-display text-sm font-bold text-[#101828] dark:text-[#F8FAFC]">
                {stage.title}
              </h4>
              <p className="mt-1 text-xs leading-relaxed text-[#64748B] dark:text-[#94A3B8]">
                {stage.detail}
              </p>

              {/* Subtle animated progress tick */}
              <div className="mt-3 h-1 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800/80">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-[#6366F1] via-[#3B82F6] to-[#8B5CF6]"
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.8, delay: 0.2 + idx * 0.14, ease: [0.22, 1, 0.36, 1] }}
                  style={{ transformOrigin: 'left' }}
                />
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}
