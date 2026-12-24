import React from 'react';
import { motion } from 'framer-motion';

export default function SectionHeading({ eyebrow, title, subtitle, align = 'center' }) {
  const alignment = align === 'left' ? 'text-left' : 'text-center mx-auto';

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={`max-w-2xl ${alignment} mb-12 md:mb-16`}
    >
      {eyebrow && (
        <span className="inline-flex items-center gap-2 rounded-full border border-[#6366F1]/25 bg-[#6366F1]/[0.06] px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#4F46E5] dark:border-[#6366F1]/35 dark:bg-[#6366F1]/10 dark:text-[#A5B4FC]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#6366F1]" aria-hidden="true" />
          {eyebrow}
        </span>
      )}
      <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#111827] sm:text-4xl dark:text-[#F8FAFC]">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3.5 text-base leading-relaxed text-[#64748B] sm:text-lg dark:text-[#94A3B8]">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
