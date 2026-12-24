import React, { useRef } from 'react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';

/**
 * Reusable scroll-linked 3D reveal + smooth pointer-tilt wrapper.
 * Falls back cleanly to a flat static card when prefers-reduced-motion is enabled.
 */
export default function Tilt3DCard({ children, className = '', maxTilt = 6 }) {
  const cardRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ['start end', 'center center'],
  });

  const scrollRotateX = useTransform(scrollYProgress, [0, 1], [11, 0]);
  const scrollY = useTransform(scrollYProgress, [0, 1], [24, 0]);
  const scrollOpacity = useTransform(scrollYProgress, [0, 0.55], [0.2, 1]);
  const scrollScale = useTransform(scrollYProgress, [0, 1], [0.96, 1]);

  const smoothScrollRotateX = useSpring(scrollRotateX, { stiffness: 140, damping: 24 });
  const smoothScrollY = useSpring(scrollY, { stiffness: 140, damping: 24 });
  const smoothScrollScale = useSpring(scrollScale, { stiffness: 140, damping: 24 });

  // Pointer hover tilt offsets
  const hoverX = useMotionValue(0);
  const hoverY = useMotionValue(0);
  const smoothHoverX = useSpring(hoverX, { stiffness: 220, damping: 22 });
  const smoothHoverY = useSpring(hoverY, { stiffness: 220, damping: 22 });

  const combinedRotateX = useTransform(
    [smoothScrollRotateX, smoothHoverX],
    ([sx, hx]) => sx + hx
  );

  const handleMouseMove = (e) => {
    if (prefersReducedMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    hoverX.set(-py * maxTilt * 2);
    hoverY.set(px * maxTilt * 2);
  };

  const handleMouseLeave = () => {
    hoverX.set(0);
    hoverY.set(0);
  };

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div ref={cardRef} style={{ perspective: '1050px' }} className="h-full">
      <motion.div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX: combinedRotateX,
          rotateY: smoothHoverY,
          y: smoothScrollY,
          scale: smoothScrollScale,
          opacity: scrollOpacity,
          transformStyle: 'preserve-3d',
        }}
        className={`h-full will-change-transform ${className}`}
      >
        {children}
      </motion.div>
    </div>
  );
}
