import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { profile } from '../data/profile';
import { navItems } from './Navbar';

export default function Footer() {
  const year = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-slate-200/80 bg-white py-12 dark:border-slate-800/80 dark:bg-[#0B1120]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          {/* Brand */}
          <div>
            <a
              href="#home"
              className="inline-flex items-center gap-2.5 font-display text-sm font-bold tracking-[0.08em] text-[#101828] dark:text-[#F8FAFC]"
            >
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-[#101828] via-[#6366F1] to-[#3B82F6] text-xs font-extrabold text-white">
                {profile.shortName}
              </span>
              <span>KRISHA HIRPARA</span>
            </a>
            <p className="mt-2 text-sm text-[#64748B] dark:text-[#94A3B8]">{profile.title}</p>
          </div>

          {/* Quick Links */}
          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-5 gap-y-2">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="text-sm font-medium text-[#64748B] transition-colors hover:text-[#4F46E5] dark:text-[#94A3B8] dark:hover:text-[#A5B4FC]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Social Links */}
          <div className="flex items-center gap-2">
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:border-[#6366F1]/40 hover:text-[#4F46E5] dark:border-slate-800 dark:text-slate-300 dark:hover:border-[#6366F1]/50 dark:hover:text-[#A5B4FC]"
            >
              <Linkedin className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:border-[#6366F1]/40 hover:text-[#4F46E5] dark:border-slate-800 dark:text-slate-300 dark:hover:border-[#6366F1]/50 dark:hover:text-[#A5B4FC]"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={`mailto:${profile.email}`}
              aria-label="Email Krisha Hirpara"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:border-[#6366F1]/40 hover:text-[#4F46E5] dark:border-slate-800 dark:text-slate-300 dark:hover:border-[#6366F1]/50 dark:hover:text-[#A5B4FC]"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-slate-100 pt-6 sm:flex-row dark:border-slate-800/80">
          <p className="text-xs text-[#64748B] dark:text-[#94A3B8]">
            &copy; {year} {profile.fullName}. All Rights Reserved.
          </p>

          <motion.button
            type="button"
            onClick={scrollToTop}
            whileHover={{ y: -2, scale: 1.03 }}
            whileTap={{ scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 380, damping: 22 }}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-[#F8FAFC] px-3 py-1.5 text-xs font-semibold text-[#475569] transition-colors hover:border-[#6366F1]/40 hover:text-[#4F46E5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6366F1] dark:border-slate-800 dark:bg-[#111827] dark:text-[#CBD5E1] dark:hover:border-[#6366F1]/50 dark:hover:text-[#A5B4FC]"
          >
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            Back to Top
          </motion.button>
        </div>
      </div>
    </footer>
  );
}
