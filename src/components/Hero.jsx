import React, { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import {
  ArrowRight,
  Code2,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
} from 'lucide-react';
import { profile } from '../data/profile';
import DataAnalyticsBackdrop from './DataAnalyticsBackdrop';
import DataOrbitRing from './DataOrbitRing';

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] },
  }),
};

const focusRotator = [
  'Python & Pandas',
  'SQL & Relational Databases',
  'Power BI & Advanced Excel',
  'Exploratory Data Analysis',
  'Shopify & Web Development',
];

export default function Hero({ onOpenResume }) {
  const [imageError, setImageError] = useState(false);
  const [focusIdx, setFocusIdx] = useState(0);
  const heroRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return undefined;
    const id = setInterval(() => {
      setFocusIdx((prev) => (prev + 1) % focusRotator.length);
    }, 2600);
    return () => clearInterval(id);
  }, [prefersReducedMotion]);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const smoothScroll = useSpring(scrollYProgress, { stiffness: 120, damping: 24, restDelta: 0.001 });
  const portraitRotateX = useTransform(smoothScroll, [0, 1], [0, 14]);
  const portraitRotateY = useTransform(smoothScroll, [0, 1], [0, -10]);
  const portraitY = useTransform(smoothScroll, [0, 1], [0, -34]);
  const portraitScale = useTransform(smoothScroll, [0, 1], [1, 0.92]);
  const pillAnalyticsY = useTransform(smoothScroll, [0, 1], [0, -56]);
  const pillShopifyY = useTransform(smoothScroll, [0, 1], [0, 38]);

  const handleExploreClick = () => {
    const el = document.getElementById('projects');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      ref={heroRef}
      id="home"
      className="relative overflow-hidden border-b border-slate-200/70 bg-[#F8FAFC] dark:border-slate-800/70 dark:bg-[#0B1120]"
    >
      {/* Subtle architectural grid, data analytics motion backdrop & ambient gradients */}
      <div className="bg-grid-pattern pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_80%)]" aria-hidden="true" />
      <DataAnalyticsBackdrop />
      <div
        className="animate-ambient-1 pointer-events-none absolute -top-24 left-1/4 h-80 w-80 rounded-full bg-[#6366F1]/12 blur-3xl dark:bg-[#6366F1]/18"
        aria-hidden="true"
      />
      <div
        className="animate-ambient-2 pointer-events-none absolute right-0 top-1/3 h-72 w-72 rounded-full bg-[#3B82F6]/10 blur-3xl dark:bg-[#8B5CF6]/14"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl px-4 pb-16 pt-12 sm:px-6 sm:pt-16 lg:px-8 lg:pb-20 lg:pt-24">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column */}
          <div className="lg:col-span-7">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0}
              className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/85 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#4F46E5] shadow-xs dark:border-slate-800 dark:bg-slate-900/75 dark:text-[#A5B4FC]"
            >
              <span className="h-2 w-2 rounded-full bg-[#6366F1]" aria-hidden="true" />
              {profile.greeting}
            </motion.div>

            <motion.h1
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.08}
              className="mt-5 font-display text-4xl font-extrabold tracking-tight text-[#101828] sm:text-5xl lg:text-6xl lg:leading-[1.08] dark:text-[#F8FAFC]"
            >
              {profile.fullName}
            </motion.h1>

            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.16}
              className="mt-3 font-display text-xl font-semibold tracking-tight sm:text-2xl"
            >
              <span className="bg-gradient-to-r from-[#6366F1] via-[#3B82F6] to-[#8B5CF6] bg-clip-text text-transparent">
                {profile.title}
              </span>
            </motion.p>

            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.22}
              className="mt-5 max-w-xl text-base leading-relaxed text-[#475569] sm:text-lg dark:text-[#94A3B8]"
            >
              {profile.heroSummary}
            </motion.p>

            {/* Location + Live Focus Rotator */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.28}
              className="mt-5 flex flex-wrap items-center gap-3 text-sm font-medium text-[#64748B] dark:text-[#94A3B8]"
            >
              <span className="inline-flex items-center gap-2">
                <MapPin className="h-4 w-4 text-[#6366F1]" aria-hidden="true" />
                <span>{profile.location}</span>
              </span>
              <span className="hidden h-3.5 w-px bg-slate-300 sm:inline-block dark:bg-slate-700" aria-hidden="true" />
              <div className="inline-flex items-center gap-2 rounded-full border border-[#6366F1]/25 bg-white/80 px-3 py-1 text-xs shadow-xs backdrop-blur-sm dark:border-[#6366F1]/35 dark:bg-slate-900/75">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
                <span className="text-[#64748B] dark:text-[#94A3B8]">Focus:</span>
                <div className="relative h-4 w-44 overflow-hidden">
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={focusRotator[focusIdx]}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute inset-0 truncate font-semibold text-[#4F46E5] dark:text-[#A5B4FC]"
                    >
                      {focusRotator[focusIdx]}
                    </motion.span>
                  </AnimatePresence>
                </div>
              </div>
            </motion.div>

            {/* Primary & Secondary CTAs */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.34}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <motion.button
                type="button"
                onClick={handleExploreClick}
                whileHover={prefersReducedMotion ? undefined : { y: -2, scale: 1.02 }}
                whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
                transition={{ type: 'spring', stiffness: 400, damping: 22 }}
                className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#101828] to-[#1E293B] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-shadow hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6366F1] dark:from-[#6366F1] dark:to-[#3B82F6]"
              >
                <span>Explore My Work</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
              </motion.button>

              <motion.button
                type="button"
                onClick={onOpenResume}
                whileHover={prefersReducedMotion ? undefined : { y: -2, scale: 1.02 }}
                whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
                transition={{ type: 'spring', stiffness: 400, damping: 22 }}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300/90 bg-white px-6 py-3 text-sm font-semibold text-[#111827] shadow-xs transition-colors hover:border-[#6366F1]/50 hover:text-[#4F46E5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6366F1] dark:border-slate-700 dark:bg-slate-900/70 dark:text-[#F8FAFC] dark:hover:border-[#6366F1]/60 dark:hover:text-[#A5B4FC]"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download Resume</span>
              </motion.button>
            </motion.div>

            {/* Social Links */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.4}
              className="mt-8 flex items-center gap-3"
            >
              <span className="text-xs font-semibold uppercase tracking-[0.12em] text-[#64748B] dark:text-[#94A3B8]">
                Connect
              </span>
              <span className="h-px w-6 bg-slate-300 dark:bg-slate-700" aria-hidden="true" />
              <div className="flex items-center gap-2">
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  title="LinkedIn"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition-all hover:-translate-y-0.5 hover:border-[#6366F1]/40 hover:text-[#4F46E5] dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-300 dark:hover:border-[#6366F1]/50 dark:hover:text-[#A5B4FC]"
                >
                  <Linkedin className="h-[18px] w-[18px]" aria-hidden="true" />
                </a>
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  title="GitHub"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition-all hover:-translate-y-0.5 hover:border-[#6366F1]/40 hover:text-[#4F46E5] dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-300 dark:hover:border-[#6366F1]/50 dark:hover:text-[#A5B4FC]"
                >
                  <Github className="h-[18px] w-[18px]" aria-hidden="true" />
                </a>
                <a
                  href={`mailto:${profile.email}`}
                  aria-label={`Email ${profile.email}`}
                  title="Email"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition-all hover:-translate-y-0.5 hover:border-[#6366F1]/40 hover:text-[#4F46E5] dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-300 dark:hover:border-[#6366F1]/50 dark:hover:text-[#A5B4FC]"
                >
                  <Mail className="h-[18px] w-[18px]" aria-hidden="true" />
                </a>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Editorial Portrait Frame with 3D Scroll Depth */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            style={{ perspective: '1050px' }}
            className="relative flex justify-center lg:col-span-5 lg:justify-end"
          >
            <motion.div
              style={
                prefersReducedMotion
                  ? undefined
                  : {
                    rotateX: portraitRotateX,
                    rotateY: portraitRotateY,
                    y: portraitY,
                    scale: portraitScale,
                    transformStyle: 'preserve-3d',
                  }
              }
              className="relative w-full max-w-[340px] sm:max-w-[368px] will-change-transform"
            >
              {/* Subtle animated outer data-orbit ring */}
              <DataOrbitRing />

              {/* Subtle gradient border portrait container */}
              <div className="relative rounded-[1.75rem] bg-gradient-to-br from-[#6366F1]/45 via-[#3B82F6]/30 to-[#8B5CF6]/45 p-[2px] shadow-[0_20px_50px_rgba(16,24,40,0.09)] dark:shadow-[0_20px_60px_rgba(0,0,0,0.45)]">
                <div className="relative aspect-[4/4.4] w-full overflow-hidden rounded-[calc(1.75rem-2px)] bg-white dark:bg-[#111827]">
                  {!imageError ? (
                    <img
                      src={profile.profileImage}
                      alt={`Portrait of ${profile.fullName}`}
                      onError={() => setImageError(true)}
                      className="h-full w-full object-cover object-top"
                    />
                  ) : (
                    /* Refined portrait placeholder when public/images/profile.jpg isn't supplied yet */
                    <div className="relative flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-slate-50 via-white to-indigo-50/70 px-6 text-center dark:from-[#0F172A] dark:via-[#111827] dark:to-[#1E1B4B]/50">
                      <div
                        className="pointer-events-none absolute inset-0 opacity-60 [background-image:radial-gradient(rgba(99,102,241,0.16)_1px,transparent_1px)] [background-size:20px_20px]"
                        aria-hidden="true"
                      />
                      <div className="relative flex h-28 w-28 items-center justify-center rounded-full bg-gradient-to-br from-[#101828] via-[#6366F1] to-[#3B82F6] p-[3px] shadow-lg">
                        <div className="flex h-full w-full items-center justify-center rounded-full bg-white font-display text-3xl font-extrabold tracking-tight text-[#101828] dark:bg-[#0B1120] dark:text-white">
                          {profile.shortName}
                        </div>
                      </div>
                      <p className="relative mt-5 font-display text-lg font-bold text-[#101828] dark:text-[#F8FAFC]">
                        {profile.fullName}
                      </p>
                      <p className="relative mt-1 text-xs font-medium text-[#64748B] dark:text-[#94A3B8]">
                        Portrait placeholder
                      </p>
                      <p className="relative mt-3 max-w-[210px] rounded-lg border border-slate-200/80 bg-white/80 px-3 py-1.5 text-[11px] leading-relaxed text-[#64748B] dark:border-slate-700/70 dark:bg-slate-900/70 dark:text-[#94A3B8]">
                        Add your photo at <code className="font-mono text-[10px] text-[#4F46E5] dark:text-[#A5B4FC]">public/images/profile.jpg</code>
                      </p>
                    </div>
                  )}
                </div>
              </div>

              {/* Minimal floating context pills with counter-parallax Z-depth */}
              <motion.div
                initial={{ opacity: 0, x: -16 }}
                animate={
                  prefersReducedMotion
                    ? { opacity: 1, x: 0 }
                    : { opacity: 1, x: 0, y: [0, -6, 0] }
                }
                transition={{
                  opacity: { duration: 0.55, delay: 0.48 },
                  x: { duration: 0.55, delay: 0.48 },
                  y: { duration: 4.5, delay: 1, repeat: Infinity, ease: 'easeInOut' },
                }}
                style={prefersReducedMotion ? undefined : { y: pillAnalyticsY, z: 36 }}
                className="absolute -left-4 bottom-8 hidden items-center gap-2.5 rounded-xl border border-slate-200/90 bg-white/95 px-3.5 py-2.5 shadow-md backdrop-blur-md sm:flex dark:border-slate-700/80 dark:bg-[#111827]/95"
              >
                <span className="inline-flex h-8 w-8 items-end justify-center gap-[3px] rounded-lg bg-[#6366F1]/10 px-1.5 pb-1.5 dark:bg-[#6366F1]/20" aria-hidden="true">
                  <span className="animate-bar-1 h-2.5 w-1 rounded-full bg-[#6366F1] dark:bg-[#A5B4FC]" />
                  <span className="animate-bar-2 h-4 w-1 rounded-full bg-[#3B82F6] dark:bg-[#93C5FD]" />
                  <span className="animate-bar-3 h-3 w-1 rounded-full bg-[#8B5CF6] dark:bg-[#C4B5FD]" />
                </span>
                <div className="leading-tight">
                  <p className="text-[11px] font-medium text-[#64748B] dark:text-[#94A3B8]">Current Focus</p>
                  <p className="text-xs font-semibold text-[#111827] dark:text-[#F8FAFC]">Data Analytics</p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 16 }}
                animate={
                  prefersReducedMotion
                    ? { opacity: 1, x: 0 }
                    : { opacity: 1, x: 0, y: [0, 6, 0] }
                }
                transition={{
                  opacity: { duration: 0.55, delay: 0.56 },
                  x: { duration: 0.55, delay: 0.56 },
                  y: { duration: 5.2, delay: 1.4, repeat: Infinity, ease: 'easeInOut' },
                }}
                style={prefersReducedMotion ? undefined : { y: pillShopifyY, z: 28 }}
                className="absolute -right-4 top-8 hidden items-center gap-2.5 rounded-xl border border-slate-200/90 bg-white/95 px-3.5 py-2.5 shadow-md backdrop-blur-md sm:flex dark:border-slate-700/80 dark:bg-[#111827]/95"
              >
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#3B82F6]/10 text-[#3B82F6] dark:bg-[#3B82F6]/20 dark:text-[#93C5FD]">
                  <Code2 className="h-4 w-4" aria-hidden="true" />
                </span>
                <div className="leading-tight">
                  <p className="text-[11px] font-medium text-[#64748B] dark:text-[#94A3B8]">Background</p>
                  <p className="text-xs font-semibold text-[#111827] dark:text-[#F8FAFC]">Shopify &amp; Web</p>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.75, duration: 0.5 }}
          className="mt-14 flex justify-center lg:mt-16"
        >
          <a
            href="#about"
            aria-label="Scroll to About section"
            className="group inline-flex flex-col items-center gap-2 text-xs font-medium text-[#64748B] transition-colors hover:text-[#4F46E5] dark:text-[#94A3B8] dark:hover:text-[#A5B4FC]"
          >
            <span className="tracking-wider uppercase text-[10px]">Scroll to explore</span>
            <span className="relative flex h-8 w-5 items-start justify-center rounded-full border border-slate-300/90 p-1 dark:border-slate-700" aria-hidden="true">
              <motion.span
                className="h-2 w-1 rounded-full bg-gradient-to-b from-[#6366F1] to-[#3B82F6]"
                animate={{ y: [0, 11, 0], opacity: [0.95, 0.35, 0.95] }}
                transition={{ duration: 1.9, repeat: Infinity, ease: 'easeInOut' }}
              />
            </span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
