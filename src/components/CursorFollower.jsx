import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';

/**
 * Subtle, precision-themed Data Analytics cursor follower for desktop fine-pointer devices.
 * Leaves the native cursor intact for accessibility and zero input lag.
 */
export default function CursorFollower() {
  const prefersReducedMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hoverInteractive, setHoverInteractive] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [ripples, setRipples] = useState([]);

  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);

  const ringX = useSpring(rawX, { stiffness: 260, damping: 26, mass: 0.5 });
  const ringY = useSpring(rawY, { stiffness: 260, damping: 26, mass: 0.5 });

  const dotX = useSpring(rawX, { stiffness: 650, damping: 35, mass: 0.2 });
  const dotY = useSpring(rawY, { stiffness: 650, damping: 35, mass: 0.2 });

  useEffect(() => {
    if (typeof window === 'undefined' || prefersReducedMotion) {
      setEnabled(false);
      return undefined;
    }

    const mq = window.matchMedia('(pointer: fine) and (hover: hover)');
    const updateMatch = () => setEnabled(mq.matches);
    updateMatch();
    mq.addEventListener?.('change', updateMatch);

    if (!mq.matches) {
      return () => mq.removeEventListener?.('change', updateMatch);
    }

    const handleMove = (e) => {
      rawX.set(e.clientX);
      rawY.set(e.clientY);
      setVisible(true);

      const target = e.target;
      if (target instanceof Element) {
        const interactive = Boolean(
          target.closest('a, button, [role="button"], [role="tab"], input, textarea, select, canvas')
        );
        setHoverInteractive(interactive);
      }
    };

    const handleDown = (e) => {
      setPressed(true);
      const id = Date.now() + Math.random();
      setRipples((prev) => [...prev.slice(-4), { id, x: e.clientX, y: e.clientY }]);
      setTimeout(() => {
        setRipples((prev) => prev.filter((r) => r.id !== id));
      }, 550);
    };

    const handleUp = () => setPressed(false);
    const handleLeave = () => setVisible(false);

    window.addEventListener('pointermove', handleMove, { passive: true });
    window.addEventListener('pointerdown', handleDown, { passive: true });
    window.addEventListener('pointerup', handleUp, { passive: true });
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      mq.removeEventListener?.('change', updateMatch);
      window.removeEventListener('pointermove', handleMove);
      window.removeEventListener('pointerdown', handleDown);
      window.removeEventListener('pointerup', handleUp);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [prefersReducedMotion, rawX, rawY]);

  if (!enabled || prefersReducedMotion) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden" aria-hidden="true">
      {/* Spring-lagged outer precision ring */}
      <motion.div
        style={{
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          opacity: visible ? 1 : 0,
          scale: pressed ? 0.82 : hoverInteractive ? 1.45 : 1,
        }}
        transition={{ duration: 0.16, ease: 'easeOut' }}
        className={`fixed left-0 top-0 h-9 w-9 rounded-full border transition-colors duration-200 ${
          hoverInteractive
            ? 'border-[#6366F1]/75 bg-[#6366F1]/[0.08] shadow-[0_0_18px_rgba(99,102,241,0.22)] dark:border-[#A5B4FC]/80 dark:bg-[#6366F1]/15'
            : 'border-[#6366F1]/40 bg-transparent dark:border-[#A5B4FC]/40'
        }`}
      >
        {/* Subtle crosshair ticks */}
        <span className="absolute -top-1 left-1/2 h-1.5 w-[1.5px] -translate-x-1/2 rounded-full bg-[#6366F1]/60 dark:bg-[#A5B4FC]/70" />
        <span className="absolute -bottom-1 left-1/2 h-1.5 w-[1.5px] -translate-x-1/2 rounded-full bg-[#3B82F6]/60 dark:bg-[#93C5FD]/70" />
      </motion.div>

      {/* Fast trailing center data-node dot */}
      <motion.div
        style={{
          x: dotX,
          y: dotY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          opacity: visible ? (hoverInteractive ? 0.35 : 0.85) : 0,
          scale: pressed ? 1.5 : 1,
        }}
        transition={{ duration: 0.12 }}
        className="fixed left-0 top-0 h-1.5 w-1.5 rounded-full bg-gradient-to-r from-[#6366F1] to-[#3B82F6]"
      />

      {/* Click ripple pulses */}
      {ripples.map((r) => (
        <motion.span
          key={r.id}
          initial={{ opacity: 0.65, scale: 0.3 }}
          animate={{ opacity: 0, scale: 2.2 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          style={{
            left: r.x,
            top: r.y,
            translateX: '-50%',
            translateY: '-50%',
          }}
          className="fixed h-8 w-8 rounded-full border border-[#6366F1]/70 dark:border-[#A5B4FC]/75"
        />
      ))}
    </div>
  );
}
