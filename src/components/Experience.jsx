import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Briefcase, Calendar, CheckCircle2, Clock } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { experiences } from '../data/experience';

export default function Experience() {
  return (
    <section id="experience" className="relative bg-white py-20 sm:py-24 dark:bg-[#0F172A]/40">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Experience & Focus"
          title="Professional Experience"
          subtitle="Practical Shopify development exposure alongside my ongoing structured learning in Data Analytics."
        />

        <div className="mx-auto max-w-4xl">
          <div className="relative space-y-8 before:absolute before:bottom-4 before:left-5 before:top-4 before:w-px before:bg-slate-200 sm:before:left-6 dark:before:bg-slate-800">
            {experiences.map((exp, idx) => {
              const isWork = exp.type === 'work';
              const Icon = isWork ? Briefcase : BookOpen;

              return (
                <motion.article
                  key={exp.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: idx * 0.08 }}
                  className="relative pl-14 sm:pl-16"
                >
                  {/* Timeline node */}
                  <div
                    className={`absolute left-0 top-1 flex h-10 w-10 items-center justify-center rounded-xl border-4 border-white shadow-sm sm:h-12 sm:w-12 dark:border-[#0B1120] ${
                      isWork
                        ? 'bg-gradient-to-br from-[#101828] to-[#3B82F6] text-white'
                        : 'bg-gradient-to-br from-[#6366F1] to-[#8B5CF6] text-white'
                    }`}
                    aria-hidden="true"
                  >
                    {!isWork && (
                      <span className="absolute -inset-1 animate-ping rounded-xl bg-[#6366F1]/30" />
                    )}
                    <Icon className="relative h-4 w-4 sm:h-5 sm:w-5" />
                  </div>

                  {/* Card */}
                  <div className="rounded-2xl border border-slate-200/90 bg-[#F8FAFC] p-6 transition-all hover:border-[#6366F1]/35 hover:shadow-[0_8px_30px_rgba(16,24,40,0.05)] sm:p-7 dark:border-slate-800 dark:bg-[#111827] dark:hover:border-[#6366F1]/40">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                              isWork
                                ? 'bg-[#3B82F6]/10 text-[#1D4ED8] dark:bg-[#3B82F6]/20 dark:text-[#93C5FD]'
                                : 'bg-[#6366F1]/10 text-[#4F46E5] dark:bg-[#6366F1]/20 dark:text-[#A5B4FC]'
                            }`}
                          >
                            {isWork ? (
                              <Briefcase className="h-3 w-3" aria-hidden="true" />
                            ) : (
                              <Clock className="h-3 w-3" aria-hidden="true" />
                            )}
                            {exp.status}
                          </span>
                        </div>
                        <h3 className="mt-2.5 font-display text-xl font-bold text-[#101828] dark:text-[#F8FAFC]">
                          {exp.role}
                        </h3>
                        <p className="mt-1 text-sm font-medium text-[#64748B] dark:text-[#94A3B8]">
                          {exp.company ? exp.company : exp.location}
                        </p>
                      </div>

                      <div className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-[#475569] dark:border-slate-700/80 dark:bg-[#0B1120] dark:text-[#CBD5E1]">
                        <Calendar className="h-3.5 w-3.5 text-[#6366F1]" aria-hidden="true" />
                        <span>{exp.dateRange}</span>
                      </div>
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-[#475569] sm:text-base dark:text-[#94A3B8]">
                      {exp.summary}
                    </p>

                    <ul className="mt-4 space-y-2">
                      {exp.responsibilities.map((item) => (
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

                    {!isWork && (
                      <div className="mt-5 rounded-xl border border-[#6366F1]/20 bg-white/90 p-4 dark:border-[#6366F1]/30 dark:bg-[#0B1120]/80">
                        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                          <span className="font-semibold text-[#101828] dark:text-[#F8FAFC]">
                            Active Analytics Curriculum Focus
                          </span>
                          <span className="font-mono font-semibold text-[#4F46E5] dark:text-[#A5B4FC]">
                            In Progress · Est. Feb 2027
                          </span>
                        </div>
                        <div className="mt-3 grid gap-2 sm:grid-cols-2">
                          {[
                            { area: 'Querying & Spreadsheets', items: 'SQL · Advanced Excel' },
                            { area: 'Python Data Stack', items: 'Python · Pandas · NumPy' },
                            { area: 'BI & Reporting', items: 'Power BI · Visual Storytelling' },
                            { area: 'Analytical Methods', items: 'Data Cleaning · EDA · Matplotlib · Seaborn' },
                          ].map((mod) => (
                            <div
                              key={mod.area}
                              className="rounded-lg border border-slate-200/80 bg-[#F8FAFC] px-3 py-2 dark:border-slate-800 dark:bg-[#111827]"
                            >
                              <p className="text-[11px] font-bold text-[#101828] dark:text-[#F8FAFC]">
                                {mod.area}
                              </p>
                              <p className="mt-0.5 font-mono text-[10px] text-[#4F46E5] dark:text-[#A5B4FC]">
                                {mod.items}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {isWork && !exp.company && (
                      <p className="mt-4 rounded-lg border border-dashed border-slate-300/90 bg-white/70 px-3.5 py-2 text-xs text-[#64748B] dark:border-slate-700 dark:bg-[#0B1120]/60 dark:text-[#94A3B8]">
                        Employer name and exact employment dates can be added in{' '}
                        <code className="font-mono text-[#4F46E5] dark:text-[#A5B4FC]">
                          src/data/experience.js
                        </code>{' '}
                        once confirmed from the resume.
                      </p>
                    )}

                    <div className="mt-5 flex flex-wrap gap-2">
                      {exp.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-[#475569] dark:border-slate-700/80 dark:bg-[#0B1120] dark:text-[#CBD5E1]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
