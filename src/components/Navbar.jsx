import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { Download, Menu, Search, X } from 'lucide-react';
import ThemeToggle from './ThemeToggle';
import { profile } from '../data/profile';

export const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar({ activeSection, theme, onToggleTheme, onOpenResume, onOpenPalette }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 28, restDelta: 0.001 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  const handleNavClick = (id) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        scrolled
          ? 'border-b border-slate-200/80 bg-white/80 backdrop-blur-lg shadow-[0_1px_16px_rgba(16,24,40,0.04)] dark:border-slate-800/80 dark:bg-[#0B1120]/80 dark:shadow-[0_1px_16px_rgba(0,0,0,0.28)]'
          : 'border-b border-transparent bg-[#F8FAFC]/70 backdrop-blur-sm dark:bg-[#0B1120]/70'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:h-[72px] lg:px-8">
        {/* Left: Brand Monogram + Name */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          className="group flex shrink-0 items-center gap-2.5 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6366F1]"
          aria-label="Krisha Hirpara — Back to top"
        >
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#101828] via-[#6366F1] to-[#3B82F6] font-display text-sm font-extrabold tracking-tight text-white shadow-sm transition-transform duration-200 group-hover:scale-105">
            {profile.shortName}
          </span>
          <span className="hidden font-display text-sm font-bold tracking-[0.06em] text-[#101828] sm:inline dark:text-[#F8FAFC]">
            KRISHA <span className="font-medium text-[#64748B] dark:text-[#94A3B8]">HIRPARA</span>
          </span>
        </a>

        {/* Center: Desktop Navigation */}
        <nav aria-label="Primary navigation" className="hidden lg:flex lg:items-center lg:gap-1">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.id);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`relative rounded-lg px-3 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6366F1] ${
                  isActive
                    ? 'text-[#4F46E5] dark:text-[#A5B4FC]'
                    : 'text-[#64748B] hover:text-[#111827] dark:text-[#94A3B8] dark:hover:text-[#F8FAFC]'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="activeNavIndicator"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-gradient-to-r from-[#6366F1] to-[#3B82F6]"
                    aria-hidden="true"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Right: Actions */}
        <div className="flex shrink-0 items-center gap-2.5">
          {onOpenPalette && (
            <button
              type="button"
              onClick={onOpenPalette}
              aria-label="Open quick navigation (Ctrl+K)"
              title="Quick navigation (Ctrl+K)"
              className="hidden h-9 items-center gap-2 rounded-lg border border-slate-200/90 bg-white/80 px-2.5 text-xs font-medium text-slate-600 transition-colors hover:border-[#6366F1]/40 hover:text-[#6366F1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6366F1] md:inline-flex dark:border-slate-700/80 dark:bg-slate-900/80 dark:text-slate-300 dark:hover:border-[#6366F1]/50 dark:hover:text-[#A5B4FC]"
            >
              <Search className="h-3.5 w-3.5" aria-hidden="true" />
              <kbd className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-slate-500 dark:bg-slate-800 dark:text-slate-400">
                Ctrl K
              </kbd>
            </button>
          )}
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />

          <button
            type="button"
            onClick={onOpenResume}
            className="hidden items-center gap-2 rounded-lg bg-[#101828] px-3.5 py-2 text-xs font-semibold text-white shadow-sm transition-all hover:bg-[#1E293B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6366F1] sm:inline-flex dark:bg-[#6366F1] dark:hover:bg-[#5558E6]"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Download Resume</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200/90 bg-white/80 text-slate-700 transition-colors hover:border-[#6366F1]/40 hover:text-[#6366F1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6366F1] lg:hidden dark:border-slate-700/80 dark:bg-slate-900/80 dark:text-slate-200"
          >
            {mobileOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="mobile-nav-drawer"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-slate-200/80 bg-white/95 backdrop-blur-lg lg:hidden dark:border-slate-800/80 dark:bg-[#0B1120]/95"
          >
            <div className="mx-auto max-w-6xl space-y-1 px-4 py-4 sm:px-6">
              {navItems.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(item.id);
                    }}
                    className={`flex items-center justify-between rounded-lg px-3.5 py-2.5 text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[#6366F1]/10 text-[#4F46E5] dark:bg-[#6366F1]/15 dark:text-[#A5B4FC]'
                        : 'text-[#475569] hover:bg-slate-100 hover:text-[#111827] dark:text-[#94A3B8] dark:hover:bg-slate-800/70 dark:hover:text-[#F8FAFC]'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span className="h-1.5 w-1.5 rounded-full bg-[#6366F1]" aria-hidden="true" />
                    )}
                  </a>
                );
              })}

              <div className="pt-2 sm:hidden">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenResume();
                  }}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#101828] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1E293B] dark:bg-[#6366F1] dark:hover:bg-[#5558E6]"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Download Resume</span>
                </button>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
      {/* Razor-thin scroll progress data line */}
      <motion.div
        style={{ scaleX, transformOrigin: '0% 50%' }}
        className="pointer-events-none h-[2px] w-full bg-gradient-to-r from-[#6366F1] via-[#3B82F6] to-[#8B5CF6]"
        aria-hidden="true"
      />
    </header>
  );
}
