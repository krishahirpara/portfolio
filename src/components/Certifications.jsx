import React from 'react';
import { motion } from 'framer-motion';
import { Award, ExternalLink, FileText, Sparkles } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { certifications } from '../data/certifications';

export default function Certifications() {
  return (
    <section
      id="certifications"
      className="relative border-y border-slate-200/70 bg-[#F8FAFC] py-20 sm:py-24 dark:border-slate-800/70 dark:bg-[#0B1120]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Milestones"
          title="Certifications & Achievements"
          subtitle="Verified credentials and milestones will be showcased here as they are earned."
        />

        {certifications.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {certifications.map((cert, idx) => (
              <motion.article
                key={cert.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="flex flex-col rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-[#111827]"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#6366F1]/10 text-[#4F46E5] dark:bg-[#6366F1]/20 dark:text-[#A5B4FC]">
                  <Award className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-display text-lg font-bold text-[#101828] dark:text-[#F8FAFC]">
                  {cert.name}
                </h3>
                <p className="mt-1 text-sm font-medium text-[#64748B] dark:text-[#94A3B8]">
                  {cert.organization}
                </p>
                <p className="mt-1 text-xs text-[#64748B] dark:text-[#94A3B8]">{cert.date}</p>
                <div className="mt-5 flex flex-wrap gap-2 pt-3 border-t border-slate-100 dark:border-slate-800">
                  {cert.credentialUrl && (
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#4F46E5] hover:underline dark:text-[#A5B4FC]"
                    >
                      Verify Credential <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                  {cert.fileUrl && (
                    <a
                      href={cert.fileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#475569] hover:underline dark:text-[#CBD5E1]"
                    >
                      View Certificate <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </motion.article>
            ))}
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="mx-auto max-w-2xl rounded-2xl border border-dashed border-slate-300 bg-white/80 p-8 text-center sm:p-10 dark:border-slate-700/80 dark:bg-[#111827]/70"
          >
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#6366F1]/10 text-[#4F46E5] dark:bg-[#6366F1]/20 dark:text-[#A5B4FC]">
              <Sparkles className="h-6 w-6" aria-hidden="true" />
            </div>
            <h3 className="mt-4 font-display text-lg font-bold text-[#101828] dark:text-[#F8FAFC]">
              New learning milestones coming soon.
            </h3>
            <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[#64748B] dark:text-[#94A3B8]">
              Rather than listing placeholder awards or unverified certificates, this space is reserved for authentic credentials as they are completed—including the ongoing Data Analytics course expected to finish in February 2027.
            </p>
            <p className="mt-4 text-xs text-[#64748B] dark:text-[#94A3B8]">
              Easy to update in{' '}
              <code className="font-mono text-[#4F46E5] dark:text-[#A5B4FC]">
                src/data/certifications.js
              </code>
            </p>
          </motion.div>
        )}
      </div>
    </section>
  );
}
