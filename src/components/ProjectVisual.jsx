import React from 'react';
import { motion } from 'framer-motion';
import {
  Activity,
  BarChart3,
  LayoutGrid,
  Lock,
  ShoppingBag,
  Stethoscope,
} from 'lucide-react';

/**
 * Clean conceptual editorial illustrations for project cards when actual screenshots
 * are not yet provided. Explicitly marked as illustrations rather than screenshots.
 */
export default function ProjectVisual({ project, compact = false }) {
  if (project.image) {
    return (
      <img
        src={project.image}
        alt={`Screenshot of ${project.title}`}
        loading="lazy"
        className="h-full w-full object-cover"
      />
    );
  }

  const wrapperClass =
    'relative flex h-full w-full items-center justify-center overflow-hidden p-5 select-none';

  switch (project.visualType) {
    case 'hospital':
      return (
        <div
          className={`${wrapperClass} bg-gradient-to-br from-[#EEF2FF] via-[#F8FAFC] to-[#DBEAFE] dark:from-[#0F172A] dark:via-[#111827] dark:to-[#172554]`}
        >
          <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-[#3B82F6]/15 blur-2xl" />
          <div className="relative w-full max-w-[270px] rounded-xl border border-slate-200/90 bg-white/95 p-3.5 shadow-sm dark:border-slate-700/80 dark:bg-[#0B1120]/90">
            <div className="flex items-center justify-between border-b border-slate-100 pb-2.5 dark:border-slate-800">
              <div className="flex items-center gap-2">
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-[#3B82F6]/15 text-[#2563EB] dark:text-[#93C5FD]">
                  <Stethoscope className="h-3.5 w-3.5" />
                </span>
                <span className="text-[11px] font-semibold text-slate-700 dark:text-slate-200">
                  Appointment Flow
                </span>
              </div>
              <Activity className="h-3.5 w-3.5 text-emerald-500" />
            </div>
            <div className="mt-3 space-y-2">
              {['Department Selection', 'Doctor Availability', 'Booking Request'].map((step, i) => (
                <div
                  key={step}
                  className="flex items-center justify-between rounded-lg bg-slate-50 px-2.5 py-1.5 text-[10px] font-medium text-slate-600 dark:bg-slate-900 dark:text-slate-300"
                >
                  <span>{step}</span>
                  <motion.span
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.55, delay: 0.15 + i * 0.14 }}
                    style={{ transformOrigin: 'left' }}
                    className={`h-1.5 w-8 rounded-full ${
                      i === 0 ? 'bg-[#3B82F6]' : i === 1 ? 'bg-[#6366F1]' : 'bg-[#8B5CF6]'
                    }`}
                  />
                </div>
              ))}
            </div>
          </div>
          {!compact && <IllustrationBadge />}
        </div>
      );

    case 'analytics':
      return (
        <div
          className={`${wrapperClass} bg-gradient-to-br from-[#F5F3FF] via-[#F8FAFC] to-[#E0E7FF] dark:from-[#0F172A] dark:via-[#1E1B4B]/60 dark:to-[#111827]`}
        >
          <div className="absolute -left-6 -bottom-6 h-32 w-32 rounded-full bg-[#8B5CF6]/15 blur-2xl" />
          <div className="relative w-full max-w-[270px] rounded-xl border border-slate-200/90 bg-white/95 p-3.5 shadow-sm dark:border-slate-700/80 dark:bg-[#0B1120]/90">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-[#6366F1]/15 text-[#4F46E5] dark:text-[#A5B4FC]">
                  <BarChart3 className="h-3.5 w-3.5" />
                </span>
                <span className="text-[11px] font-semibold text-slate-700 dark:text-slate-200">
                  Regression Concept
                </span>
              </div>
              <span className="text-[9px] font-semibold uppercase tracking-wider text-slate-400">
                ~20k rows
              </span>
            </div>
            <svg viewBox="0 0 220 78" className="mt-3 h-16 w-full" aria-hidden="true">
              <line x1="12" y1="68" x2="210" y2="68" stroke="currentColor" className="text-slate-200 dark:text-slate-800" strokeWidth="1.5" />
              <line x1="12" y1="10" x2="12" y2="68" stroke="currentColor" className="text-slate-200 dark:text-slate-800" strokeWidth="1.5" />
              {[
                [28, 56, 57], [44, 49, 53], [58, 52, 50], [75, 41, 46], [92, 44, 42], [108, 35, 38],
                [124, 38, 35], [140, 29, 31], [156, 31, 27], [173, 22, 23], [190, 18, 20], [202, 24, 17],
              ].map(([cx, cy, ry], idx) => (
                <g key={idx}>
                  <motion.line
                    x1={cx}
                    y1={cy}
                    x2={cx}
                    y2={ry}
                    stroke="#8B5CF6"
                    strokeWidth="1"
                    strokeDasharray="2 2"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 0.55 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.3, delay: 0.9 + idx * 0.03 }}
                  />
                  <motion.circle
                    cx={cx}
                    cy={cy}
                    r="3"
                    className="fill-[#6366F1]/80 dark:fill-[#A5B4FC]/90"
                    initial={{ scale: 0, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.35, delay: 0.1 + idx * 0.05 }}
                  />
                </g>
              ))}
              <motion.line
                x1="22"
                y1="58"
                x2="206"
                y2="16"
                stroke="#3B82F6"
                strokeWidth="2"
                strokeDasharray="4 3"
                initial={{ pathLength: 0, opacity: 0 }}
                whileInView={{ pathLength: 1, opacity: 1 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 1.15, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
              />
            </svg>
          </div>
          {!compact && <IllustrationBadge />}
        </div>
      );

    case 'bank':
      return (
        <div
          className={`${wrapperClass} bg-gradient-to-br from-[#F1F5F9] via-[#F8FAFC] to-[#E2E8F0] dark:from-[#0B1120] dark:via-[#111827] dark:to-[#1E293B]`}
        >
          <div className="relative w-full max-w-[270px] rounded-xl border border-slate-200/90 bg-white/95 p-3.5 shadow-sm dark:border-slate-700/80 dark:bg-[#0B1120]/90">
            <div className="flex items-center justify-between border-b border-slate-100 pb-2.5 dark:border-slate-800">
              <div className="flex items-center gap-2">
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-[#101828]/10 text-[#101828] dark:bg-slate-700 dark:text-slate-100">
                  <Lock className="h-3.5 w-3.5" />
                </span>
                <span className="text-[11px] font-semibold text-slate-700 dark:text-slate-200">
                  Locker Records Grid
                </span>
              </div>
              <span className="h-2 w-2 rounded-full bg-slate-400" />
            </div>
            <div className="mt-3 grid grid-cols-4 gap-2">
              {Array.from({ length: 8 }).map((_, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.85 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.32, delay: i * 0.05 }}
                  className={`flex h-8 items-center justify-center rounded-md border text-[9px] font-semibold ${
                    i % 3 === 0
                      ? 'border-[#6366F1]/30 bg-[#6366F1]/10 text-[#4F46E5] dark:text-[#A5B4FC]'
                      : 'border-slate-200 bg-slate-50 text-slate-400 dark:border-slate-800 dark:bg-slate-900'
                  }`}
                >
                  L-{i + 1}
                </motion.div>
              ))}
            </div>
          </div>
          {!compact && <IllustrationBadge />}
        </div>
      );

    case 'shopify':
      return (
        <div
          className={`${wrapperClass} bg-gradient-to-br from-[#ECFDF5] via-[#F8FAFC] to-[#E0E7FF] dark:from-[#064E3B]/25 dark:via-[#111827] dark:to-[#0F172A]`}
        >
          <div className="relative w-full max-w-[270px] rounded-xl border border-slate-200/90 bg-white/95 p-3.5 shadow-sm dark:border-slate-700/80 dark:bg-[#0B1120]/90">
            <div className="flex items-center justify-between border-b border-slate-100 pb-2.5 dark:border-slate-800">
              <div className="flex items-center gap-2">
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-500/15 text-emerald-600 dark:text-emerald-300">
                  <ShoppingBag className="h-3.5 w-3.5" />
                </span>
                <span className="text-[11px] font-semibold text-slate-700 dark:text-slate-200">
                  Storefront Layout
                </span>
              </div>
              <span className="h-1.5 w-8 rounded-full bg-emerald-500/60" />
            </div>
            <div className="mt-3 grid grid-cols-3 gap-2">
              <div className="col-span-3 h-7 rounded-md bg-gradient-to-r from-[#6366F1]/20 to-[#3B82F6]/15" />
              {[0, 1, 2].map((i) => (
                <div
                  key={i}
                  className="space-y-1.5 rounded-md border border-slate-200/80 bg-slate-50 p-1.5 dark:border-slate-800 dark:bg-slate-900"
                >
                  <div className="h-7 rounded bg-slate-200/70 dark:bg-slate-800" />
                  <div className="h-1.5 w-3/4 rounded-full bg-slate-300/80 dark:bg-slate-700" />
                </div>
              ))}
            </div>
          </div>
          {!compact && <IllustrationBadge />}
        </div>
      );

    case 'portfolio':
    default:
      return (
        <div
          className={`${wrapperClass} bg-gradient-to-br from-[#EEF2FF] via-[#F8FAFC] to-[#F5F3FF] dark:from-[#0B1120] dark:via-[#1E1B4B]/50 dark:to-[#111827]`}
        >
          <div className="relative w-full max-w-[270px] rounded-xl border border-slate-200/90 bg-white/95 p-3.5 shadow-sm dark:border-slate-700/80 dark:bg-[#0B1120]/90">
            <div className="flex items-center justify-between border-b border-slate-100 pb-2.5 dark:border-slate-800">
              <div className="flex items-center gap-2">
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-[#101828] via-[#6366F1] to-[#3B82F6] text-[10px] font-extrabold text-white">
                  KH
                </span>
                <span className="text-[11px] font-semibold text-slate-700 dark:text-slate-200">
                  Portfolio System
                </span>
              </div>
              <LayoutGrid className="h-3.5 w-3.5 text-[#6366F1]" />
            </div>
            <div className="mt-3 space-y-2">
              <div className="flex items-center gap-2">
                <div className="h-2.5 w-20 rounded-full bg-[#101828]/80 dark:bg-slate-200/80" />
                <div className="h-2.5 w-12 rounded-full bg-[#6366F1]/50" />
              </div>
              <div className="h-2 w-full rounded-full bg-slate-200/80 dark:bg-slate-800" />
              <div className="grid grid-cols-3 gap-2 pt-1">
                <div className="h-7 rounded-md bg-[#6366F1]/12" />
                <div className="h-7 rounded-md bg-[#3B82F6]/12" />
                <div className="h-7 rounded-md bg-[#8B5CF6]/12" />
              </div>
            </div>
          </div>
          {!compact && <IllustrationBadge />}
        </div>
      );
  }
}

function IllustrationBadge() {
  return (
    <span className="absolute bottom-2.5 right-3 rounded-full border border-slate-200/80 bg-white/85 px-2 py-0.5 text-[9px] font-medium uppercase tracking-wider text-slate-500 backdrop-blur-sm dark:border-slate-700/80 dark:bg-slate-900/80 dark:text-slate-400">
      Conceptual Preview
    </span>
  );
}
