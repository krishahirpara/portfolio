import React, { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Check, Compass, Loader2 } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { learningJourney } from '../data/experience';

export default function LearningJourney() {
  const timelineRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 60%'],
  });
  const lineScaleY = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <section id="journey" className="relative bg-white py-20 sm:py-24 dark:bg-[#0F172A]/40">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Growth Path"
          title="Always Learning. Always Growing."
          subtitle="A clear snapshot of my journey from computer applications and web development toward Data Analytics."
        />

        <div ref={timelineRef} className="relative mx-auto max-w-4xl">
          {/* Base timeline track */}
          <div
            className="absolute bottom-2 left-4 top-2 w-px bg-slate-200 md:left-1/2 md:-translate-x-1/2 dark:bg-slate-800"
            aria-hidden="true"
          />
          {/* Scroll-driven animated progress line */}
          <motion.div
            style={{ scaleY: lineScaleY, transformOrigin: 'top' }}
            className="absolute bottom-2 left-4 top-2 w-[2px] rounded-full bg-gradient-to-b from-[#6366F1] via-[#3B82F6] to-[#8B5CF6] md:left-1/2 md:-translate-x-1/2"
            aria-hidden="true"
          />

          <div className="space-y-8">
            {learningJourney.map((step, idx) => {
              const isLeft = idx % 2 === 0;
              const isCompleted = step.status === 'completed';
              const isActive = step.status === 'active';

              return (
                <motion.div
                  key={step.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.48, delay: idx * 0.06 }}
                  className="relative grid md:grid-cols-2 md:gap-8"
                >
                  {/* Node indicator */}
                  <div
                    className={`absolute left-4 top-5 z-10 flex h-8 w-8 -translate-x-1/2 items-center justify-center rounded-full border-4 border-white shadow-sm md:left-1/2 dark:border-[#0B1120] ${isCompleted
                        ? 'bg-emerald-500 text-white'
                        : isActive
                          ? 'bg-[#6366F1] text-white'
                          : 'bg-slate-200 text-slate-600 dark:bg-slate-700 dark:text-slate-200'
                      }`}
                    aria-hidden="true"
                  >
                    {isCompleted ? (
                      <Check className="h-3.5 w-3.5" />
                    ) : isActive ? (
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    ) : (
                      <Compass className="h-3.5 w-3.5" />
                    )}
                  </div>

                  {/* Card placement */}
                  <div
                    className={`pl-12 md:pl-0 ${isLeft ? 'md:col-start-1 md:pr-6 md:text-right' : 'md:col-start-2 md:pl-6'
                      }`}
                  >
                    <motion.div
                      whileHover={{ y: -3, scale: 1.01 }}
                      transition={{ type: 'spring', stiffness: 320, damping: 24 }}
                      className="rounded-2xl border border-slate-200/90 bg-[#F8FAFC] p-5 transition-colors hover:border-[#6366F1]/35 hover:bg-white hover:shadow-xs dark:border-slate-800 dark:bg-[#111827] dark:hover:border-[#6366F1]/40"
                    >
                      <span
                        className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${isCompleted
                            ? 'bg-emerald-500/10 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300'
                            : isActive
                              ? 'bg-[#6366F1]/10 text-[#4F46E5] dark:bg-[#6366F1]/20 dark:text-[#A5B4FC]'
                              : 'bg-slate-200/70 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
                          }`}
                      >
                        {step.period}
                      </span>
                      <h3 className="mt-2 font-display text-base font-bold text-[#101828] sm:text-lg dark:text-[#F8FAFC]">
                        {step.title}
                      </h3>
                      <p className="mt-0.5 text-xs font-medium text-[#4F46E5] dark:text-[#A5B4FC]">
                        {step.subtitle}
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-[#64748B] dark:text-[#94A3B8]">
                        {step.description}
                      </p>
                    </motion.div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
