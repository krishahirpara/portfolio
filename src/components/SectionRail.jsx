import React from 'react';
import { navItems } from './Navbar';

/**
 * Minimalist floating section-dot navigation rail on wide desktop screens (xl+).
 */
export default function SectionRail({ activeSection }) {
  const handleJump = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <nav
      aria-label="Quick section rail"
      className="fixed right-5 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-end gap-2.5 xl:flex"
    >
      {navItems.map((item) => {
        const isActive = activeSection === item.id;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => handleJump(item.id)}
            aria-label={`Jump to ${item.label}`}
            aria-current={isActive ? 'true' : undefined}
            className="group flex items-center gap-2.5 py-0.5 focus-visible:outline-none"
          >
            <span
              className={`pointer-events-none rounded-md border px-2 py-0.5 text-[10px] font-semibold tracking-wide transition-all duration-200 ${
                isActive
                  ? 'translate-x-0 border-[#6366F1]/40 bg-white/95 text-[#4F46E5] opacity-100 shadow-xs dark:border-[#6366F1]/50 dark:bg-[#111827]/95 dark:text-[#A5B4FC]'
                  : 'translate-x-1 border-slate-200/80 bg-white/90 text-[#64748B] opacity-0 shadow-xs group-hover:translate-x-0 group-hover:opacity-100 dark:border-slate-700/80 dark:bg-[#111827]/90 dark:text-[#CBD5E1]'
              }`}
            >
              {item.label}
            </span>
            <span
              className={`block rounded-full transition-all duration-200 ${
                isActive
                  ? 'h-3 w-3 bg-gradient-to-br from-[#6366F1] to-[#3B82F6] ring-4 ring-[#6366F1]/20'
                  : 'h-2 w-2 bg-slate-300 group-hover:scale-125 group-hover:bg-[#6366F1] dark:bg-slate-700 dark:group-hover:bg-[#A5B4FC]'
              }`}
            />
          </button>
        );
      })}
    </nav>
  );
}
