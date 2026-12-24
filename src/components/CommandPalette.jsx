import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Check,
  Copy,
  FileText,
  FolderKanban,
  Github,
  Linkedin,
  Moon,
  Navigation,
  Search,
  Sparkles,
  Sun,
  X,
} from 'lucide-react';
import { profile } from '../data/profile';
import { projects } from '../data/projects';
import { navItems } from './Navbar';

export default function CommandPalette({
  isOpen,
  onClose,
  theme,
  onToggleTheme,
  onOpenResume,
  onOpenBrief,
  onSelectProject,
}) {
  const [query, setQuery] = useState('');
  const [copiedKey, setCopiedKey] = useState(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (!isOpen) {
      setQuery('');
      return undefined;
    }
    const timer = setTimeout(() => inputRef.current?.focus(), 60);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);

    return () => {
      clearTimeout(timer);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [isOpen, onClose]);

  const copyValue = async (key, text) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      // Fallback ignored if clipboard is blocked
    }
  };

  const items = useMemo(() => {
    const sections = [
      ...navItems,
      { id: 'data-explorer', label: 'SQL & Python Profile Explorer' },
    ].map((nav) => ({
      id: `nav-${nav.id}`,
      group: 'Jump to Section',
      label: nav.label,
      hint: `#${nav.id}`,
      icon: Navigation,
      action: () => {
        onClose();
        document.getElementById(nav.id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      },
    }));

    const projectItems = projects.map((proj) => ({
      id: `proj-${proj.id}`,
      group: 'Projects',
      label: proj.title,
      hint: proj.category,
      icon: FolderKanban,
      action: () => {
        onClose();
        onSelectProject(proj);
      },
    }));

    const quickActions = [
      {
        id: 'act-brief',
        group: 'Quick Actions',
        label: 'Open 30-Second Recruiter Brief',
        hint: 'Copy & Print',
        icon: Sparkles,
        action: () => {
          onClose();
          onOpenBrief();
        },
      },
      {
        id: 'act-resume',
        group: 'Quick Actions',
        label: 'Preview / Download Resume',
        hint: profile.resumeFilename,
        icon: FileText,
        action: () => {
          onClose();
          onOpenResume();
        },
      },
      {
        id: 'act-theme',
        group: 'Quick Actions',
        label: theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode',
        hint: 'Theme',
        icon: theme === 'dark' ? Sun : Moon,
        action: () => {
          onToggleTheme();
          onClose();
        },
      },
      {
        id: 'act-copy-email',
        group: 'Quick Actions',
        label: copiedKey === 'email' ? 'Email Copied!' : `Copy Email (${profile.email})`,
        hint: 'Clipboard',
        icon: copiedKey === 'email' ? Check : Copy,
        action: () => copyValue('email', profile.email),
      },
      {
        id: 'act-copy-phone',
        group: 'Quick Actions',
        label: copiedKey === 'phone' ? 'Phone Copied!' : `Copy Phone (${profile.phone})`,
        hint: 'Clipboard',
        icon: copiedKey === 'phone' ? Check : Copy,
        action: () => copyValue('phone', profile.phone),
      },
      {
        id: 'act-linkedin',
        group: 'Profiles',
        label: 'Open LinkedIn Profile',
        hint: 'External',
        icon: Linkedin,
        action: () => {
          window.open(profile.linkedin, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
      {
        id: 'act-github',
        group: 'Profiles',
        label: 'Open GitHub Profile',
        hint: 'External',
        icon: Github,
        action: () => {
          window.open(profile.github, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
    ];

    const all = [...quickActions, ...sections, ...projectItems];
    const q = query.trim().toLowerCase();
    if (!q) return all;
    return all.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q) ||
        item.hint.toLowerCase().includes(q)
    );
  }, [query, theme, copiedKey, onClose, onOpenResume, onSelectProject, onToggleTheme]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-[12vh] sm:px-6"
          role="dialog"
          aria-modal="true"
          aria-label="Quick navigation and actions"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#0B1120]/60 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -12 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-xl overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-2xl dark:border-slate-700/90 dark:bg-[#111827]"
          >
            {/* Search Input */}
            <div className="flex items-center gap-3 border-b border-slate-200/80 px-4 py-3.5 dark:border-slate-800">
              <Search className="h-4 w-4 shrink-0 text-[#6366F1]" aria-hidden="true" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to section, open project, copy email, or toggle theme..."
                className="flex-1 bg-transparent text-sm text-[#111827] placeholder-[#94A3B8] focus:outline-none dark:text-[#F8FAFC]"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close quick palette"
                className="inline-flex h-7 w-7 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-slate-200"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Results */}
            <div className="subtle-scroll max-h-[56vh] overflow-y-auto p-2">
              {items.length === 0 ? (
                <p className="px-4 py-8 text-center text-sm text-[#64748B] dark:text-[#94A3B8]">
                  No matching sections or actions found.
                </p>
              ) : (
                <ul className="space-y-0.5">
                  {items.map((item) => {
                    const Icon = item.icon;
                    return (
                      <li key={item.id}>
                        <button
                          type="button"
                          onClick={item.action}
                          className="group flex w-full items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-left transition-colors hover:bg-[#6366F1]/8 dark:hover:bg-[#6366F1]/15"
                        >
                          <div className="flex min-w-0 items-center gap-3">
                            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-200/80 bg-[#F8FAFC] text-[#475569] transition-colors group-hover:border-[#6366F1]/40 group-hover:text-[#4F46E5] dark:border-slate-700/80 dark:bg-[#0B1120] dark:text-[#CBD5E1] dark:group-hover:text-[#A5B4FC]">
                              <Icon className="h-4 w-4" aria-hidden="true" />
                            </span>
                            <div className="min-w-0">
                              <p className="truncate text-sm font-medium text-[#111827] dark:text-[#F8FAFC]">
                                {item.label}
                              </p>
                              <p className="text-[11px] text-[#64748B] dark:text-[#94A3B8]">
                                {item.group}
                              </p>
                            </div>
                          </div>
                          <div className="flex shrink-0 items-center gap-2 text-xs text-[#94A3B8]">
                            <span className="hidden sm:inline">{item.hint}</span>
                            <ArrowRight className="h-3.5 w-3.5 opacity-0 transition-opacity group-hover:opacity-100" aria-hidden="true" />
                          </div>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            {/* Footer hint */}
            <div className="flex items-center justify-between border-t border-slate-100 bg-[#F8FAFC] px-4 py-2 text-[11px] text-[#64748B] dark:border-slate-800 dark:bg-[#0B1120] dark:text-[#94A3B8]">
              <span>Quick Navigation &amp; Recruiter Actions</span>
              <span>ESC to close</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
