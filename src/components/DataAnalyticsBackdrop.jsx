import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

/**
 * Subtle, editorial data-analytics SVG motion backdrop for the Hero section.
 * Purely geometric/conceptual — no fake metrics, labels, or distracting glow.
 */
const scatterNodes = [
  { cx: 88, cy: 360, r: 3.5, delay: 0.1 },
  { cx: 195, cy: 315, r: 4, delay: 0.35 },
  { cx: 295, cy: 332, r: 3, delay: 0.6 },
  { cx: 410, cy: 258, r: 4.5, delay: 0.2 },
  { cx: 530, cy: 274, r: 3, delay: 0.5 },
  { cx: 650, cy: 205, r: 4.5, delay: 0.4 },
  { cx: 785, cy: 222, r: 3.5, delay: 0.7 },
  { cx: 905, cy: 158, r: 4.5, delay: 0.25 },
  { cx: 1035, cy: 176, r: 3, delay: 0.55 },
  { cx: 1145, cy: 108, r: 4.5, delay: 0.15 },
];

const barColumns = [
  { x: 64, height: 42, delay: 0 },
  { x: 96, height: 68, delay: 0.15 },
  { x: 128, height: 52, delay: 0.3 },
  { x: 160, height: 84, delay: 0.45 },
  { x: 192, height: 62, delay: 0.6 },
  { x: 224, height: 96, delay: 0.2 },
  { x: 256, height: 74, delay: 0.35 },
  { x: 288, height: 112, delay: 0.5 },
];

export default function DataAnalyticsBackdrop() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
      aria-hidden="true"
    >
      {/* Subtle architectural trend lines & connected scatter plot */}
      <svg
        viewBox="0 0 1200 440"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full opacity-[0.42] dark:opacity-[0.5]"
      >
        <defs>
          <linearGradient id="trendGradPrimary" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#6366F1" stopOpacity="0.05" />
            <stop offset="45%" stopColor="#6366F1" stopOpacity="0.32" />
            <stop offset="80%" stopColor="#3B82F6" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0.08" />
          </linearGradient>
          <linearGradient id="trendGradSecondary" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.02" />
            <stop offset="50%" stopColor="#8B5CF6" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#6366F1" stopOpacity="0.04" />
          </linearGradient>
          <linearGradient id="trendAreaFill" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#6366F1" stopOpacity="0.09" />
            <stop offset="100%" stopColor="#6366F1" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Soft area wash beneath primary trend curve */}
        <motion.path
          d="M 0 385 Q 150 340, 295 332 T 530 274 T 785 222 T 1035 176 L 1200 95 L 1200 440 L 0 440 Z"
          fill="url(#trendAreaFill)"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.4, ease: 'easeOut' }}
        />

        {/* Primary spline trend line drawing smoothly */}
        <motion.path
          d="M 0 385 C 120 355, 195 315, 295 332 C 375 344, 410 258, 530 274 C 615 285, 650 205, 785 222 C 865 232, 905 158, 1035 176 C 1095 184, 1145 108, 1200 95"
          fill="none"
          stroke="url(#trendGradPrimary)"
          strokeWidth="2"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 2.2, ease: [0.22, 1, 0.36, 1] }}
        />

        {/* Secondary subtle dashed regression curve */}
        <motion.path
          d="M 40 398 L 1180 112"
          fill="none"
          stroke="url(#trendGradSecondary)"
          strokeWidth="1.5"
          strokeDasharray="6 8"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 2.6, delay: 0.3, ease: 'easeOut' }}
        />

        {/* Connected scatter nodes with gentle pulse */}
        {scatterNodes.map((node, idx) => (
          <g key={idx}>
            <motion.circle
              cx={node.cx}
              cy={node.cy}
              r={node.r + 5}
              className="fill-[#6366F1]/10 dark:fill-[#A5B4FC]/12"
              initial={{ scale: 0.6, opacity: 0 }}
              animate={{ scale: [0.85, 1.35, 0.85], opacity: [0.2, 0.65, 0.2] }}
              transition={{
                duration: 4.2,
                delay: node.delay + 1,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              style={{ transformOrigin: `${node.cx}px ${node.cy}px` }}
            />
            <motion.circle
              cx={node.cx}
              cy={node.cy}
              r={node.r}
              className="fill-[#6366F1]/45 dark:fill-[#A5B4FC]/55"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.45, delay: 0.6 + idx * 0.1 }}
            />
          </g>
        ))}

        {/* Traveling highlight pulse along the trend line (disabled for reduced motion) */}
        {!prefersReducedMotion && (
          <circle r="3.5" className="fill-[#3B82F6] opacity-70 dark:fill-[#93C5FD]">
            <animateMotion
              dur="11s"
              repeatCount="indefinite"
              path="M 0 385 C 120 355, 195 315, 295 332 C 375 344, 410 258, 530 274 C 615 285, 650 205, 785 222 C 865 232, 905 158, 1035 176 C 1095 184, 1145 108, 1200 95"
            />
          </circle>
        )}
      </svg>

      {/* Subtle breathing bar-chart silhouettes tucked along bottom-left */}
      <svg
        viewBox="0 0 360 130"
        className="absolute bottom-0 left-4 hidden h-28 w-72 opacity-[0.18] lg:block dark:opacity-[0.22]"
      >
        <defs>
          <linearGradient id="bgBarGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#6366F1" />
            <stop offset="100%" stopColor="#3B82F6" stopOpacity="0.15" />
          </linearGradient>
        </defs>
        {barColumns.map((bar, idx) => (
          <motion.rect
            key={idx}
            x={bar.x}
            y={130 - bar.height}
            width="16"
            rx="4"
            height={bar.height}
            fill="url(#bgBarGrad)"
            initial={{ scaleY: 0.15, opacity: 0 }}
            animate={{ scaleY: [0.78, 1, 0.78], opacity: 1 }}
            transition={{
              scaleY: {
                duration: 4.6 + (idx % 3) * 0.7,
                delay: bar.delay,
                repeat: Infinity,
                ease: 'easeInOut',
              },
              opacity: { duration: 0.8, delay: bar.delay },
            }}
            style={{ transformOrigin: `${bar.x + 8}px 130px` }}
          />
        ))}
      </svg>
    </div>
  );
}
