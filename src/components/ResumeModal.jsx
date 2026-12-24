import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertCircle, Download, ExternalLink, FileText, X } from 'lucide-react';
import { profile } from '../data/profile';

export default function ResumeModal({ isOpen, onClose }) {
  const [availability, setAvailability] = useState('checking'); // 'checking' | 'ready' | 'missing'

  useEffect(() => {
    if (!isOpen) return undefined;

    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);

    let active = true;
    setAvailability('checking');

    fetch(profile.resumeUrl, { method: 'HEAD' })
      .then((res) => {
        if (!active) return;
        const type = res.headers.get('content-type') || '';
        if (res.ok && !type.includes('text/html')) {
          setAvailability('ready');
        } else {
          setAvailability('missing');
        }
      })
      .catch(() => {
        if (active) setAvailability('missing');
      });

    return () => {
      active = false;
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#0B1120]/65 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ duration: 0.22 }}
            className="relative z-10 flex w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-[#111827]"
          >
            {/* Header */}
            <div className="flex items-center justify-between gap-4 border-b border-slate-200 px-6 py-4 dark:border-slate-800">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#6366F1]/10 text-[#4F46E5] dark:bg-[#6366F1]/20 dark:text-[#A5B4FC]">
                  <FileText className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h3
                    id="resume-modal-title"
                    className="font-display text-base font-bold text-[#101828] dark:text-[#F8FAFC]"
                  >
                    {profile.fullName} — Resume
                  </h3>
                  <p className="text-xs text-[#64748B] dark:text-[#94A3B8]">
                    {profile.resumeFilename}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close resume dialog"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-[#64748B] transition-colors hover:bg-slate-100 hover:text-[#111827] dark:hover:bg-slate-800 dark:hover:text-white"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Body */}
            <div className="p-6">
              {availability === 'ready' ? (
                <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-[#0B1120]">
                  <iframe
                    src={profile.resumeUrl}
                    title={`${profile.fullName} Resume Preview`}
                    className="h-[55vh] w-full"
                  />
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-[#F8FAFC] px-6 py-12 text-center dark:border-slate-700 dark:bg-[#0B1120]">
                  <AlertCircle className="h-8 w-8 text-[#6366F1]" aria-hidden="true" />
                  <h4 className="mt-3 font-display text-base font-bold text-[#101828] dark:text-[#F8FAFC]">
                    {availability === 'checking'
                      ? 'Checking resume file...'
                      : 'Resume PDF not uploaded yet'}
                  </h4>
                  <p className="mt-2 max-w-md text-sm leading-relaxed text-[#64748B] dark:text-[#94A3B8]">
                    To enable live preview and downloading without placeholder content, place your actual PDF file at{' '}
                    <code className="font-mono text-[#4F46E5] dark:text-[#A5B4FC]">
                      public/resume.pdf
                    </code>
                    .
                  </p>
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 bg-[#F8FAFC] px-6 py-4 dark:border-slate-800 dark:bg-[#0B1120]/80">
              <p className="text-xs text-[#64748B] dark:text-[#94A3B8]">
                Served from <code className="font-mono">/resume.pdf</code>
              </p>
              <div className="flex flex-wrap items-center gap-2.5">
                {availability === 'ready' && (
                  <>
                    <a
                      href={profile.resumeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-[#334155] transition-colors hover:border-[#6366F1]/40 hover:text-[#4F46E5] dark:border-slate-700 dark:bg-[#111827] dark:text-[#CBD5E1]"
                    >
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      Open in New Tab
                    </a>
                    <a
                      href={profile.resumeUrl}
                      download={profile.resumeFilename}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#101828] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1E293B] dark:bg-[#6366F1] dark:hover:bg-[#5558E6]"
                    >
                      <Download className="h-3.5 w-3.5" aria-hidden="true" />
                      Download PDF
                    </a>
                  </>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-[#475569] hover:text-[#111827] dark:border-slate-700 dark:bg-[#111827] dark:text-[#CBD5E1]"
                >
                  Close
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
