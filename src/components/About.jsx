import React from 'react';
import { motion } from 'framer-motion';
import { BarChart3, GraduationCap, Quote, ShoppingBag, Sparkles } from 'lucide-react';
import SectionHeading from './SectionHeading';
import AnalyticsWorkflow from './AnalyticsWorkflow';
import { profile } from '../data/profile';

const iconMap = {
  GraduationCap,
  ShoppingBag,
  BarChart3,
};

export default function About({ onOpenBrief }) {
  return (
    <section id="about" className="relative bg-white py-20 sm:py-24 dark:bg-[#0F172A]/40">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Profile"
          title="About Me"
          subtitle="A little about my journey"
        />

        <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          {/* Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
            className="space-y-5 lg:col-span-7"
          >
            <p className="text-lg leading-relaxed font-medium text-[#1E293B] dark:text-[#E2E8F0]">
              {profile.aboutIntro}
            </p>
            {profile.aboutExtended.map((paragraph, idx) => (
              <p
                key={idx}
                className="text-base leading-relaxed text-[#64748B] dark:text-[#94A3B8]"
              >
                {paragraph}
              </p>
            ))}

            {/* Statement blockquote */}
            <div className="relative mt-6 overflow-hidden rounded-2xl border border-[#6366F1]/20 bg-gradient-to-br from-[#6366F1]/[0.05] via-white to-[#3B82F6]/[0.05] p-6 dark:border-[#6366F1]/30 dark:from-[#6366F1]/10 dark:via-[#111827] dark:to-[#3B82F6]/10">
              <Quote
                className="mb-2 h-6 w-6 text-[#6366F1]/70 dark:text-[#A5B4FC]/70"
                aria-hidden="true"
              />
              <p className="font-display text-base font-semibold leading-relaxed text-[#101828] sm:text-lg dark:text-[#F8FAFC]">
                &ldquo;{profile.philosophy}&rdquo;
              </p>
              {onOpenBrief && (
                <button
                  type="button"
                  onClick={onOpenBrief}
                  className="mt-4 inline-flex items-center gap-1.5 rounded-lg border border-[#6366F1]/30 bg-white/90 px-3.5 py-2 text-xs font-semibold text-[#4F46E5] shadow-xs transition-all hover:border-[#6366F1]/60 hover:bg-white dark:border-[#6366F1]/40 dark:bg-[#0B1120] dark:text-[#A5B4FC]"
                >
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>View 30-Second Recruiter Brief</span>
                </button>
              )}
            </div>
          </motion.div>

          {/* Three Highlight Cards */}
          <div className="grid gap-4 sm:grid-cols-3 lg:col-span-5 lg:grid-cols-1">
            {profile.aboutHighlights.map((item, idx) => {
              const Icon = iconMap[item.icon] || GraduationCap;
              return (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  className="group flex items-start gap-4 rounded-2xl border border-slate-200/90 bg-[#F8FAFC] p-5 transition-all hover:border-[#6366F1]/35 hover:bg-white hover:shadow-[0_8px_30px_rgba(16,24,40,0.05)] dark:border-slate-800 dark:bg-[#111827] dark:hover:border-[#6366F1]/40 dark:hover:bg-[#111827]/90"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#6366F1]/15 to-[#3B82F6]/15 text-[#4F46E5] transition-transform duration-200 group-hover:scale-105 dark:from-[#6366F1]/25 dark:to-[#3B82F6]/20 dark:text-[#A5B4FC]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#64748B] dark:text-[#94A3B8]">
                      {item.label}
                    </p>
                    <h3 className="mt-1 font-display text-base font-bold text-[#101828] dark:text-[#F8FAFC]">
                      {item.value}
                    </h3>
                    <p className="mt-0.5 text-sm text-[#64748B] dark:text-[#94A3B8]">
                      {item.detail}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Conceptual Animated Data Analytics Workflow */}
        <AnalyticsWorkflow />
      </div>
    </section>
  );
}
