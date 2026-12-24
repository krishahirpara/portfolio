import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

/**
 * Subtle rotating orbital data-arc ring around the Hero portrait container.
 */
export default function DataOrbitRing() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <svg
      viewBox="0 0 420 460"
      className="pointer-events-none absolute -inset-6 hidden h-[calc(100%+3rem)] w-[calc(100%+3rem)] sm:block"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="orbitGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#6366F1" stopOpacity="0.55" />
          <stop offset="50%" stopColor="#3B82F6" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0.5" />
        </linearGradient>
      </defs>

      {/* Outer subtle segmented data ring */}
      <motion.rect
        x="16"
        y="16"
        width="388"
        height="428"
        rx="44"
        fill="none"
        stroke="url(#orbitGrad)"
        strokeWidth="1.5"
        strokeDasharray="10 14"
        initial={{ strokeDashoffset: 0, opacity: 0.45 }}
        animate={
          prefersReducedMotion
            ? { opacity: 0.45 }
            : { strokeDashoffset: -192, opacity: [0.35, 0.72, 0.35] }
        }
        transition={
          prefersReducedMotion
            ? undefined
            : {
                strokeDashoffset: { duration: 18, repeat: Infinity, ease: 'linear' },
                opacity: { duration: 6, repeat: Infinity, ease: 'easeInOut' },
              }
        }
      />

      {/* Corner tick nodes */}
      {[
        { cx: 52, cy: 16, delay: 0 },
        { cx: 404, cy: 120, delay: 1 },
        { cx: 368, cy: 444, delay: 2 },
        { cx: 16, cy: 332, delay: 3 },
      ].map((dot, idx) => (
        <motion.circle
          key={idx}
          cx={dot.cx}
          cy={dot.cy}
          r="3.5"
          className="fill-[#6366F1]/70 dark:fill-[#A5B4FC]/80"
          animate={
            prefersReducedMotion
              ? { opacity: 0.65 }
              : { scale: [0.85, 1.35, 0.85], opacity: [0.4, 0.95, 0.4] }
          }
          transition={
            prefersReducedMotion
              ? undefined
              : { duration: 3.6, delay: dot.delay * 0.6, repeat: Infinity, ease: 'easeInOut' }
          }
          style={{ transformOrigin: `${dot.cx}px ${dot.cy}px` }}
        />
      ))}
    </svg>
  );
}
