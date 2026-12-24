import React from 'react';
import { motion } from 'framer-motion';
import { Award, Calendar, CheckCircle2, GraduationCap, MapPin } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { education } from '../data/education';

export default function Education() {
  return (
    <section id="education" className="relative bg-white py-20 sm:py-24 dark:bg-[#0F172A]/40">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Academics"
          title="Education"
          subtitle="Academic foundation in computer applications, web technologies, and databases."
        />

        <div className="mx-auto max-w-3xl">
          {education.map((edu) => (
            <motion.article
              key={edu.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55 }}
              className="relative overflow-hidden rounded-2xl border border-slate-200/90 bg-[#F8FAFC] p-6 shadow-xs sm:p-8 dark:border-slate-800 dark:bg-[#111827]"
            >
              {/* Subtle top accent bar */}
              <div
                className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#6366F1] via-[#3B82F6] to-[#8B5CF6]"
                aria-hidden="true"
              />

              <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#6366F1] to-[#3B82F6] text-white shadow-sm">
                    <GraduationCap className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <div>
                    <span className="inline-flex items-center rounded-full bg-[#6366F1]/10 px-2.5 py-0.5 text-xs font-semibold text-[#4F46E5] dark:bg-[#6366F1]/20 dark:text-[#A5B4FC]">
                      {edu.status}
                    </span>
                    <h3 className="mt-2 font-display text-xl font-bold text-[#101828] sm:text-2xl dark:text-[#F8FAFC]">
                      {edu.degree}
                    </h3>
                    <p className="mt-1 text-base font-medium text-[#475569] dark:text-[#CBD5E1]">
                      {edu.university}
                    </p>
                    <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-[#64748B] dark:text-[#94A3B8]">
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="h-4 w-4 text-[#6366F1]" aria-hidden="true" />
                        Graduation Year: {edu.graduationYear}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="h-4 w-4 text-[#6366F1]" aria-hidden="true" />
                        {edu.location}
                      </span>
                    </div>
                  </div>
                </div>

                {/* CGPA Badge */}
                <motion.div
                  whileHover={{ scale: 1.05, y: -2 }}
                  transition={{ type: 'spring', stiffness: 320, damping: 20 }}
                  className="flex shrink-0 items-center gap-3 self-start rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-xs sm:flex-col sm:items-center sm:gap-1 sm:px-5 sm:py-3.5 dark:border-slate-700/80 dark:bg-[#0B1120]"
                >
                  <Award className="h-4 w-4 text-[#6366F1] sm:h-5 sm:w-5" aria-hidden="true" />
                  <div className="flex items-baseline gap-1.5 sm:flex-col sm:items-center sm:gap-0">
                    <span className="font-display text-2xl font-extrabold text-[#101828] dark:text-[#F8FAFC]">
                      {edu.cgpa}
                    </span>
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[#64748B] dark:text-[#94A3B8]">
                      CGPA
                    </span>
                  </div>
                </motion.div>
              </div>

              <div className="mt-6 border-t border-slate-200/80 pt-5 dark:border-slate-800">
                <ul className="space-y-2.5">
                  {edu.highlights.map((item, idx) => (
                    <motion.li
                      key={item}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, amount: 0.3 }}
                      transition={{ duration: 0.35, delay: 0.1 + idx * 0.08 }}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-[#475569] dark:text-[#CBD5E1]"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#6366F1] dark:text-[#A5B4FC]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
