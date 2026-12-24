import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Check,
  Copy,
  FileText,
  GraduationCap,
  Briefcase,
  BarChart3,
  Mail,
  Printer,
  Sparkles,
  X,
} from 'lucide-react';
import { profile } from '../data/profile';
import { education } from '../data/education';
import { projects } from '../data/projects';

export default function RecruiterBriefModal({ isOpen, onClose, onOpenResume }) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) return undefined;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, onClose]);

  const edu = education[0];

  const plainTextSummary = [
    `CANDIDATE BRIEF — ${profile.fullName.toUpperCase()}`,
    `Title: ${profile.title}`,
    `Location: ${profile.location}`,
    `Email: ${profile.email} | Phone: ${profile.phone}`,
    `LinkedIn: ${profile.linkedin}`,
    `GitHub: ${profile.github}`,
    ``,
    `EDUCATION`,
    `• ${edu.degree} — ${edu.university} (${edu.graduationYear})`,
    `• CGPA: ${edu.cgpa} · No academic backlogs`,
    ``,
    `EXPERIENCE & ACTIVE LEARNING`,
    `• Shopify Development (~3 months practical e-commerce & frontend customization exposure)`,
    `• Data Analytics Course — In Progress (Expected Completion: February 2027)`,
    `• Learning Focus: Python, SQL, Advanced Excel, Power BI, Pandas, NumPy, Matplotlib, Seaborn, EDA`,
    ``,
    `SELECTED PROJECTS`,
    ...projects.map((p) => `• ${p.title} (${p.tags.join(', ')})`),
  ].join('\n');

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(plainTextSummary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="recruiter-brief-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#0B1120]/65 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 14 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-2xl dark:border-slate-800 dark:bg-[#111827]"
          >
            {/* Header */}
            <div className="flex items-center justify-between gap-4 border-b border-slate-200/80 bg-gradient-to-r from-[#101828] via-[#1E293B] to-[#312E81] px-6 py-4 text-white dark:border-slate-800">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/15">
                  <Sparkles className="h-4.5 w-4.5" aria-hidden="true" />
                </span>
                <div>
                  <h3 id="recruiter-brief-title" className="font-display text-base font-bold">
                    30-Second Recruiter Brief
                  </h3>
                  <p className="text-xs text-slate-300">
                    Verified snapshot ready to share with hiring teams
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close recruiter brief"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-200 transition-colors hover:bg-white/15 hover:text-white"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Body */}
            <div className="subtle-scroll flex-1 space-y-5 overflow-y-auto p-6">
              {/* Identity */}
              <div className="flex flex-wrap items-start justify-between gap-3 rounded-xl border border-slate-200/80 bg-[#F8FAFC] p-4 dark:border-slate-800 dark:bg-[#0B1120]">
                <div>
                  <h4 className="font-display text-lg font-bold text-[#101828] dark:text-[#F8FAFC]">
                    {profile.fullName}
                  </h4>
                  <p className="text-sm font-medium text-[#4F46E5] dark:text-[#A5B4FC]">
                    {profile.title}
                  </p>
                  <p className="mt-1 text-xs text-[#64748B] dark:text-[#94A3B8]">
                    {profile.location} · {profile.email} · {profile.phone}
                  </p>
                </div>
                <span className="rounded-full bg-emerald-500/10 px-2.5 py-1 text-[11px] font-semibold text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300">
                  Open to Opportunities
                </span>
              </div>

              {/* 3 Key Pillars */}
              <div className="grid gap-3 sm:grid-cols-3">
                <div className="rounded-xl border border-slate-200/80 bg-white p-3.5 dark:border-slate-800 dark:bg-[#0B1120]/70">
                  <GraduationCap className="h-4 w-4 text-[#6366F1]" aria-hidden="true" />
                  <p className="mt-2 text-[11px] font-semibold uppercase tracking-wider text-[#64748B] dark:text-[#94A3B8]">
                    Education
                  </p>
                  <p className="mt-0.5 text-sm font-bold text-[#101828] dark:text-[#F8FAFC]">
                    BCA · VNSGU (2026)
                  </p>
                  <p className="mt-0.5 text-xs text-[#64748B] dark:text-[#94A3B8]">
                    CGPA {edu.cgpa} · 0 backlogs
                  </p>
                </div>

                <div className="rounded-xl border border-slate-200/80 bg-white p-3.5 dark:border-slate-800 dark:bg-[#0B1120]/70">
                  <Briefcase className="h-4 w-4 text-[#3B82F6]" aria-hidden="true" />
                  <p className="mt-2 text-[11px] font-semibold uppercase tracking-wider text-[#64748B] dark:text-[#94A3B8]">
                    Experience
                  </p>
                  <p className="mt-0.5 text-sm font-bold text-[#101828] dark:text-[#F8FAFC]">
                    Shopify Development
                  </p>
                  <p className="mt-0.5 text-xs text-[#64748B] dark:text-[#94A3B8]">
                    ~3 months practical exposure
                  </p>
                </div>

                <div className="rounded-xl border border-slate-200/80 bg-white p-3.5 dark:border-slate-800 dark:bg-[#0B1120]/70">
                  <BarChart3 className="h-4 w-4 text-[#8B5CF6]" aria-hidden="true" />
                  <p className="mt-2 text-[11px] font-semibold uppercase tracking-wider text-[#64748B] dark:text-[#94A3B8]">
                    Active Track
                  </p>
                  <p className="mt-0.5 text-sm font-bold text-[#101828] dark:text-[#F8FAFC]">
                    Data Analytics
                  </p>
                  <p className="mt-0.5 text-xs text-[#64748B] dark:text-[#94A3B8]">
                    In progress · Est. Feb 2027
                  </p>
                </div>
              </div>

              {/* Skills & Projects Snapshot */}
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-slate-200/80 bg-[#F8FAFC] p-4 dark:border-slate-800 dark:bg-[#0B1120]">
                  <h5 className="text-xs font-bold uppercase tracking-wider text-[#64748B] dark:text-[#94A3B8]">
                    Working Knowledge
                  </h5>
                  <p className="mt-2 text-xs leading-relaxed text-[#334155] dark:text-[#CBD5E1]">
                    HTML5, CSS3, JavaScript, PHP, MySQL, Shopify, Git, GitHub
                  </p>
                  <h5 className="mt-3 text-xs font-bold uppercase tracking-wider text-[#64748B] dark:text-[#94A3B8]">
                    Currently Learning
                  </h5>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#334155] dark:text-[#CBD5E1]">
                    Python, SQL, Advanced Excel, Power BI, Pandas, NumPy, Matplotlib, Seaborn, Data Cleaning, EDA
                  </p>
                </div>

                <div className="rounded-xl border border-slate-200/80 bg-[#F8FAFC] p-4 dark:border-slate-800 dark:bg-[#0B1120]">
                  <h5 className="text-xs font-bold uppercase tracking-wider text-[#64748B] dark:text-[#94A3B8]">
                    Selected Projects
                  </h5>
                  <ul className="mt-2 space-y-1.5 text-xs text-[#334155] dark:text-[#CBD5E1]">
                    {projects.map((p) => (
                      <li key={p.id} className="flex items-start gap-1.5">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#6366F1]" />
                        <span>{p.title}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Footer actions */}
            <div className="flex flex-wrap items-center justify-between gap-2.5 border-t border-slate-200/80 bg-[#F8FAFC] px-6 py-4 dark:border-slate-800 dark:bg-[#0B1120]/80">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handleCopySummary}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#101828] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1E293B] dark:bg-[#6366F1] dark:hover:bg-[#5558E6]"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                      <span>Copied Brief!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy Brief</span>
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-[#334155] transition-colors hover:border-[#6366F1]/40 hover:text-[#4F46E5] dark:border-slate-700 dark:bg-[#111827] dark:text-[#CBD5E1]"
                >
                  <Printer className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Print</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenResume();
                  }}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-[#334155] transition-colors hover:border-[#6366F1]/40 hover:text-[#4F46E5] dark:border-slate-700 dark:bg-[#111827] dark:text-[#CBD5E1]"
                >
                  <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Resume</span>
                </button>
              </div>

              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#6366F1]/30 bg-[#6366F1]/10 px-3.5 py-2 text-xs font-semibold text-[#4F46E5] transition-colors hover:bg-[#6366F1]/15 dark:text-[#A5B4FC]"
              >
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Email Krisha</span>
              </a>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
