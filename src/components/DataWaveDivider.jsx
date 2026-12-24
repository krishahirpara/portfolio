import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

/**
 * Subtle animated SVG data-wave divider between sections.
 * Respects prefers-reduced-motion.
 */
export default function DataWaveDivider({ flip = false }) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div
      className={`pointer-events-none relative h-10 w-full overflow-hidden bg-transparent sm:h-12 ${
        flip ? 'rotate-180' : ''
      }`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 64"
        preserveAspectRatio="none"
        className="h-full w-full"
      >
        <defs>
          <linearGradient id="waveStrokeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#6366F1" stopOpacity="0.08" />
            <stop offset="35%" stopColor="#6366F1" stopOpacity="0.32" />
            <stop offset="65%" stopColor="#3B82F6" stopOpacity="0.32" />
            <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0.08" />
          </linearGradient>
        </defs>

        <motion.path
          d="M0,32 C240,56 480,8 720,32 C960,56 1200,8 1440,32"
          fill="none"
          stroke="url(#waveStrokeGrad)"
          strokeWidth="1.75"
          strokeDasharray="8 6"
          animate={
            prefersReducedMotion
              ? undefined
              : { strokeDashoffset: [0, -56] }
          }
          transition={
            prefersReducedMotion
              ? undefined
              : { duration: 4.5, repeat: Infinity, ease: 'linear' }
          }
        />

        <motion.path
          d="M0,38 C320,14 640,58 960,26 C1160,8 1320,42 1440,30"
          fill="none"
          stroke="url(#waveStrokeGrad)"
          strokeWidth="1"
          opacity="0.55"
          animate={
            prefersReducedMotion
              ? undefined
              : {
                  d: [
                    'M0,38 C320,14 640,58 960,26 C1160,8 1320,42 1440,30',
                    'M0,28 C320,52 640,12 960,40 C1160,54 1320,18 1440,34',
                    'M0,38 C320,14 640,58 960,26 C1160,8 1320,42 1440,30',
                  ],
                }
          }
          transition={
            prefersReducedMotion
              ? undefined
              : { duration: 9, repeat: Infinity, ease: 'easeInOut' }
          }
        />
      </svg>
    </div>
  );
}
