import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import { Database, Layers, LineChart, Pause, Play, RotateCcw, Sparkles } from 'lucide-react';

/**
 * Creative 3D Scroll-Morphing Data Analytics Universe.
 * Pure HTML5 HiDPI Canvas with true 3D perspective projection, back-to-front depth sorting,
 * wireframe ridges, and smooth scroll-linked morphing between 4 iconic analytical states:
 *   01 Raw Data Cloud -> 02 Structured Matrix -> 03 EDA Surface Mesh -> 04 Regression Trend Vector
 * Zero fake metrics, zero extra WebGL dependencies, full light/dark & reduced-motion support.
 */

const COLS = 18;
const ROWS = 12;
const COUNT = COLS * ROWS; // 216 particles

const STAGES = [
  {
    id: 'raw',
    step: '01',
    title: 'Raw Data Cloud',
    subtitle: 'Unsorted observations & signals',
    description:
      'Every analytical journey begins with unstructured, scattered inputs drifting in high-dimensional space.',
    badge: '216 nodes · Unstructured',
    targetProgress: 0.08,
    icon: Sparkles,
  },
  {
    id: 'matrix',
    step: '02',
    title: 'Structured Matrix',
    subtitle: 'SQL tables, rows & cleaning',
    description:
      'Cleaning and preprocessing align messy records into crisp, layered tables ready for querying.',
    badge: '3 layers · Structured',
    targetProgress: 0.38,
    icon: Database,
  },
  {
    id: 'surface',
    step: '03',
    title: 'EDA Surface Mesh',
    subtitle: 'Distributions & pattern discovery',
    description:
      'Exploratory analysis reveals peaks, valleys, variance, and relationships across variables.',
    badge: '18×12 mesh · Patterns',
    targetProgress: 0.66,
    icon: Layers,
  },
  {
    id: 'regression',
    step: '04',
    title: 'Trend & Regression',
    subtitle: 'Modeling & visual insight',
    description:
      'Clear trend vectors and residuals turn complex data into communicable insights and predictions.',
    badge: 'Best-fit vector · Insight',
    targetProgress: 0.94,
    icon: LineChart,
  },
];

// Deterministic pseudo-random helper so layout is consistent across renders
function seeded(n) {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453123;
  return x - Math.floor(x);
}

// Precompute the 4 3D morph target shapes once
function createMorphTargets() {
  const raw = [];
  const matrix = [];
  const surface = [];
  const regression = [];

  for (let i = 0; i < COUNT; i++) {
    const c = i % COLS;
    const r = Math.floor(i / COLS);
    const u = c / (COLS - 1) - 0.5; // -0.5 .. 0.5
    const v = r / (ROWS - 1) - 0.5; // -0.5 .. 0.5

    // 1. Raw Data Cloud (Fibonacci-inspired noisy 3D sphere)
    const phi = Math.acos(1 - (2 * (i + 0.5)) / COUNT);
    const theta = Math.PI * (1 + Math.sqrt(5)) * i;
    const radius = 1.45 + seeded(i + 1) * 1.15;
    raw.push([
      radius * Math.sin(phi) * Math.cos(theta),
      radius * Math.cos(phi) * 0.85,
      radius * Math.sin(phi) * Math.sin(theta),
    ]);

    // 2. Structured Matrix (3 crisp stacked 3D SQL table slices: 9x8 each)
    const slice = Math.floor(i / 72); // 0, 1, 2
    const idxInSlice = i % 72;
    const mc = idxInSlice % 9;
    const mr = Math.floor(idxInSlice / 9);
    matrix.push([
      (mc / 8 - 0.5) * 3.8,
      (slice - 1) * 1.05,
      (mr / 7 - 0.5) * 2.5,
    ]);

    // 3. EDA 3D Surface Mesh (topographical wave + Gaussian peak)
    const sx = u * 4.5;
    const sz = v * 3.1;
    const dist = Math.sqrt(sx * sx * 0.35 + sz * sz * 0.5);
    const peak = Math.exp(-dist * dist * 0.65) * 1.45;
    const wave = Math.sin(sx * 1.35) * Math.cos(sz * 1.55) * 0.55;
    surface.push([sx, -(peak + wave) + 0.3, sz]);

    // 4. 3D Regression Scatter + Trend Helix
    const t = i / (COUNT - 1) - 0.5; // -0.5 .. 0.5
    const lineX = t * 4.4;
    const lineY = -t * 2.2;
    const spreadA = (seeded(i * 3 + 7) - 0.5) * 1.1;
    const spreadB = (seeded(i * 5 + 13) - 0.5) * 1.1;
    const spiralAngle = t * Math.PI * 5;
    const spiral = i % 3 === 0 ? 0.55 : 0.28;
    regression.push([
      lineX + spreadA * 0.35,
      lineY + Math.sin(spiralAngle) * spiral + spreadB * 0.48,
      Math.cos(spiralAngle) * spiral + spreadA * 0.65,
    ]);
  }

  return { raw, matrix, surface, regression };
}

const TARGETS = createMorphTargets();

function smoothstep(t) {
  const clamped = Math.max(0, Math.min(1, t));
  return clamped * clamped * (3 - 2 * clamped);
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function interpolateShapes(p) {
  // 0.00 -> 0.33: raw -> matrix
  // 0.33 -> 0.66: matrix -> surface
  // 0.66 -> 1.00: surface -> regression
  let from;
  let to;
  let local;
  if (p < 0.333) {
    from = TARGETS.raw;
    to = TARGETS.matrix;
    local = smoothstep(p / 0.333);
  } else if (p < 0.666) {
    from = TARGETS.matrix;
    to = TARGETS.surface;
    local = smoothstep((p - 0.333) / 0.333);
  } else {
    from = TARGETS.surface;
    to = TARGETS.regression;
    local = smoothstep((p - 0.666) / 0.334);
  }

  return { from, to, local };
}

function projectPoint(x, y, z, rotX, rotY, width, height, fov, camDist) {
  // Rotate around Y axis
  const cosY = Math.cos(rotY);
  const sinY = Math.sin(rotY);
  const x1 = x * cosY - z * sinY;
  const z1 = x * sinY + z * cosY;

  // Rotate around X axis
  const cosX = Math.cos(rotX);
  const sinX = Math.sin(rotX);
  const y2 = y * cosX - z1 * sinX;
  const z2 = y * sinX + z1 * cosX;

  const denom = Math.max(1.2, camDist + z2);
  const scale = fov / denom;
  return {
    sx: width / 2 + x1 * scale,
    sy: height / 2 + y2 * scale,
    z: z2,
    scale,
  };
}

export default function Analytics3DScroll() {
  const sectionRef = useRef(null);
  const canvasRef = useRef(null);
  const pointerRef = useRef({
    x: 0,
    y: 0,
    tx: 0,
    ty: 0,
    px: -9999,
    py: -9999,
    dragRotY: 0,
    dragRotX: 0,
    isDragging: false,
    lastX: 0,
    lastY: 0,
  });
  const autoPlayRef = useRef(false);
  const autoProgressRef = useRef(0);
  const prefersReducedMotion = useReducedMotion();
  const [activeStageIdx, setActiveStageIdx] = useState(0);
  const [autoPlay, setAutoPlay] = useState(false);
  const [hasDragged, setHasDragged] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 80%', 'end 20%'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 85,
    damping: 22,
    restDelta: 0.0005,
  });

  useEffect(() => {
    autoPlayRef.current = autoPlay;
    if (autoPlay) {
      autoProgressRef.current = smoothProgress.get();
    }
  }, [autoPlay, smoothProgress]);

  // Track active stage label synced to scroll progress
  useEffect(() => {
    const unsubscribe = smoothProgress.on('change', (val) => {
      if (autoPlayRef.current) return;
      const idx =
        val < 0.24 ? 0 : val < 0.52 ? 1 : val < 0.78 ? 2 : 3;
      setActiveStageIdx((prev) => (prev === idx ? prev : idx));
    });
    return () => unsubscribe();
  }, [smoothProgress]);

  // 60fps HiDPI 3D Canvas render loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let rafId = 0;
    let width = 0;
    let height = 0;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = parent.clientWidth;
      height = parent.clientHeight;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(resize) : null;
    if (ro && canvas.parentElement) {
      ro.observe(canvas.parentElement);
    }
    window.addEventListener('resize', resize);

    const drawFrame = (timeMs) => {
      const t = timeMs * 0.001;
      const isDark = document.documentElement.classList.contains('dark');

      let p;
      if (prefersReducedMotion) {
        p = 0.62;
      } else if (autoPlayRef.current) {
        autoProgressRef.current = (autoProgressRef.current + 0.0022) % 1;
        p = autoProgressRef.current;
        const autoIdx = p < 0.24 ? 0 : p < 0.52 ? 1 : p < 0.78 ? 2 : 3;
        setActiveStageIdx((prev) => (prev === autoIdx ? prev : autoIdx));
      } else {
        p = Math.max(0, Math.min(1, smoothProgress.get()));
      }

      // Smooth pointer camera damping
      pointerRef.current.x += (pointerRef.current.tx - pointerRef.current.x) * 0.07;
      pointerRef.current.y += (pointerRef.current.ty - pointerRef.current.y) * 0.07;

      ctx.clearRect(0, 0, width, height);

      const minDim = Math.min(width, height);
      const fov = minDim * 0.92;
      const camDist = 5.2;

      const rotY =
        (prefersReducedMotion ? 0.55 : t * 0.16) +
        p * Math.PI * 1.15 +
        pointerRef.current.x * 0.6 +
        pointerRef.current.dragRotY;
      const rotX =
        0.34 +
        Math.sin(p * Math.PI) * 0.28 +
        pointerRef.current.y * 0.35 +
        pointerRef.current.dragRotX;

      const { from, to, local } = interpolateShapes(p);

      // Compute morphed 3D coordinates + live ambient ripple
      const projected = new Array(COUNT);
      for (let i = 0; i < COUNT; i++) {
        const fx = from[i][0];
        const fy = from[i][1];
        const fz = from[i][2];
        const tx = to[i][0];
        const ty = to[i][1];
        const tz = to[i][2];

        let x = lerp(fx, tx, local);
        let y = lerp(fy, ty, local);
        let z = lerp(fz, tz, local);

        if (!prefersReducedMotion) {
          // Gentle alive wave modulation stronger in surface & cloud states
          const waveStrength = p < 0.2 ? 0.11 : p > 0.45 && p < 0.8 ? 0.14 : 0.04;
          y += Math.sin(t * 1.4 + x * 1.1 + z * 0.9) * waveStrength;
        }

        const pr = projectPoint(x, y, z, rotX, rotY, width, height, fov, camDist);
        projected[i] = {
          ...pr,
          wx: x,
          wy: y,
          wz: z,
          idx: i,
          col: i % COLS,
          row: Math.floor(i / COLS),
        };
      }

      // Draw subtle 3D floor axis ring beneath the structure
      const axisPairs = [
        [[-2.5, 1.35, 0], [2.5, 1.35, 0], isDark ? 'rgba(99,102,241,0.32)' : 'rgba(79,70,229,0.22)'],
        [[0, 1.35, -1.85], [0, 1.35, 1.85], isDark ? 'rgba(59,130,246,0.32)' : 'rgba(37,99,235,0.22)'],
      ];
      ctx.lineWidth = 1;
      axisPairs.forEach(([a, b, stroke]) => {
        const pa = projectPoint(a[0], a[1], a[2], rotX, rotY, width, height, fov, camDist);
        const pb = projectPoint(b[0], b[1], b[2], rotX, rotY, width, height, fov, camDist);
        ctx.beginPath();
        ctx.strokeStyle = stroke;
        ctx.setLineDash([4, 6]);
        ctx.moveTo(pa.sx, pa.sy);
        ctx.lineTo(pb.sx, pb.sy);
        ctx.stroke();
      });
      ctx.setLineDash([]);

      // Draw glowing wireframe lattice during EDA Surface phase (blends smoothly!)
      const meshAlpha =
        p > 0.36 && p < 0.88
          ? Math.sin(((p - 0.36) / 0.52) * Math.PI) * (isDark ? 0.42 : 0.32)
          : 0;
      if (meshAlpha > 0.02) {
        ctx.lineWidth = 1;
        for (let r = 0; r < ROWS; r++) {
          for (let c = 0; c < COLS; c++) {
            const idx = r * COLS + c;
            const cur = projected[idx];
            if (c < COLS - 1) {
              const right = projected[idx + 1];
              ctx.beginPath();
              ctx.strokeStyle = isDark
                ? `rgba(129, 140, 248, ${meshAlpha})`
                : `rgba(79, 70, 229, ${meshAlpha})`;
              ctx.moveTo(cur.sx, cur.sy);
              ctx.lineTo(right.sx, right.sy);
              ctx.stroke();
            }
            if (r < ROWS - 1) {
              const down = projected[idx + COLS];
              ctx.beginPath();
              ctx.strokeStyle = isDark
                ? `rgba(96, 165, 250, ${meshAlpha})`
                : `rgba(37, 99, 235, ${meshAlpha})`;
              ctx.moveTo(cur.sx, cur.sy);
              ctx.lineTo(down.sx, down.sy);
              ctx.stroke();
            }
          }
        }
      }

      // Draw crisp table row lines during Structured Matrix phase
      const tableAlpha =
        p > 0.12 && p < 0.56
          ? Math.sin(((p - 0.12) / 0.44) * Math.PI) * (isDark ? 0.38 : 0.28)
          : 0;
      if (tableAlpha > 0.02) {
        ctx.lineWidth = 1;
        for (let s = 0; s < 3; s++) {
          const offset = s * 72;
          for (let mr = 0; mr < 8; mr++) {
            const a = projected[offset + mr * 9];
            const b = projected[offset + mr * 9 + 8];
            ctx.beginPath();
            ctx.strokeStyle = isDark
              ? `rgba(56, 189, 248, ${tableAlpha})`
              : `rgba(59, 130, 246, ${tableAlpha})`;
            ctx.moveTo(a.sx, a.sy);
            ctx.lineTo(b.sx, b.sy);
            ctx.stroke();
          }
        }
      }

      // Draw glowing diagonal best-fit Regression Trend Vector + residual ticks in Stage 04
      const regAlpha = p > 0.68 ? smoothstep((p - 0.68) / 0.24) : 0;
      if (regAlpha > 0.02) {
        // Residual connector lines from select points to trend axis
        ctx.lineWidth = 1;
        ctx.setLineDash([2, 3]);
        for (let i = 0; i < COUNT; i += 6) {
          const pt = projected[i];
          const tLine = i / (COUNT - 1) - 0.5;
          const linePt = projectPoint(
            tLine * 4.4,
            -tLine * 2.2,
            0,
            rotX,
            rotY,
            width,
            height,
            fov,
            camDist
          );
          ctx.beginPath();
          ctx.strokeStyle = isDark
            ? `rgba(196, 181, 253, ${regAlpha * 0.45})`
            : `rgba(124, 58, 237, ${regAlpha * 0.4})`;
          ctx.moveTo(pt.sx, pt.sy);
          ctx.lineTo(linePt.sx, linePt.sy);
          ctx.stroke();
        }
        ctx.setLineDash([]);

        // Glowing trend vector line
        const pStart = projectPoint(-2.35, 1.18, 0, rotX, rotY, width, height, fov, camDist);
        const pEnd = projectPoint(2.35, -1.18, 0, rotX, rotY, width, height, fov, camDist);
        const grad = ctx.createLinearGradient(pStart.sx, pStart.sy, pEnd.sx, pEnd.sy);
        grad.addColorStop(0, `rgba(99, 102, 241, ${regAlpha * 0.65})`);
        grad.addColorStop(0.5, `rgba(59, 130, 246, ${regAlpha})`);
        grad.addColorStop(1, `rgba(139, 92, 246, ${regAlpha})`);

        ctx.beginPath();
        ctx.strokeStyle = grad;
        ctx.lineWidth = 4;
        ctx.lineCap = 'round';
        ctx.moveTo(pStart.sx, pStart.sy);
        ctx.lineTo(pEnd.sx, pEnd.sy);
        ctx.stroke();

        // Subtle pulse orb traveling along the regression vector
        const pulseT = prefersReducedMotion ? 0.72 : (t * 0.38) % 1;
        const orbX = lerp(-2.35, 2.35, pulseT);
        const orbY = lerp(1.18, -1.18, pulseT);
        const orb = projectPoint(orbX, orbY, 0, rotX, rotY, width, height, fov, camDist);
        ctx.beginPath();
        ctx.arc(orb.sx, orb.sy, 11 * (orb.scale / (fov / camDist)), 0, Math.PI * 2);
        ctx.fillStyle = isDark
          ? `rgba(56, 189, 248, ${regAlpha * 0.25})`
          : `rgba(59, 130, 246, ${regAlpha * 0.2})`;
        ctx.fill();
        ctx.beginPath();
        ctx.arc(orb.sx, orb.sy, 4.5 * (orb.scale / (fov / camDist)), 0, Math.PI * 2);
        ctx.fillStyle = isDark ? `rgba(224, 242, 254, ${regAlpha})` : `rgba(37, 99, 235, ${regAlpha})`;
        ctx.fill();
      }

      // Draw faint neighbor links during Raw Data Cloud phase
      const cloudAlpha = p < 0.32 ? (1 - p / 0.32) * (isDark ? 0.2 : 0.14) : 0;
      if (cloudAlpha > 0.015) {
        ctx.lineWidth = 0.8;
        for (let i = 0; i < COUNT; i += 3) {
          const a = projected[i];
          const b = projected[(i + 7) % COUNT];
          const dx = a.sx - b.sx;
          const dy = a.sy - b.sy;
          if (dx * dx + dy * dy < 9500) {
            ctx.beginPath();
            ctx.strokeStyle = isDark
              ? `rgba(165, 180, 252, ${cloudAlpha})`
              : `rgba(99, 102, 241, ${cloudAlpha})`;
            ctx.moveTo(a.sx, a.sy);
            ctx.lineTo(b.sx, b.sy);
            ctx.stroke();
          }
        }
      }

      // Depth-sort particles back-to-front so closer nodes render on top
      const sorted = [...projected].sort((a, b) => b.z - a.z);

      for (let i = 0; i < sorted.length; i++) {
        const pt = sorted[i];
        const depthNorm = Math.max(0, Math.min(1, 1 - (pt.z + 2.8) / 5.6));
        const r = (1.9 + depthNorm * 3.1) * (pt.scale / (fov / camDist));
        const alpha = 0.28 + depthNorm * 0.72;

        // Choose smooth Indigo -> Blue -> Purple tone by coordinate
        const colorMix = pt.idx % 3;
        let fill;
        let halo;
        if (colorMix === 0) {
          fill = isDark
            ? `rgba(129, 140, 248, ${alpha})`
            : `rgba(79, 70, 229, ${alpha})`;
          halo = `rgba(99, 102, 241, ${alpha * 0.22})`;
        } else if (colorMix === 1) {
          fill = isDark
            ? `rgba(96, 165, 250, ${alpha})`
            : `rgba(37, 99, 235, ${alpha})`;
          halo = `rgba(59, 130, 246, ${alpha * 0.22})`;
        } else {
          fill = isDark
            ? `rgba(192, 132, 252, ${alpha})`
            : `rgba(124, 58, 237, ${alpha})`;
          halo = `rgba(139, 92, 246, ${alpha * 0.22})`;
        }

        // Soft halo on foreground nodes
        if (depthNorm > 0.58) {
          ctx.beginPath();
          ctx.arc(pt.sx, pt.sy, r * 2.4, 0, Math.PI * 2);
          ctx.fillStyle = halo;
          ctx.fill();
        }

        ctx.beginPath();
        ctx.arc(pt.sx, pt.sy, Math.max(1.2, r), 0, Math.PI * 2);
        ctx.fillStyle = fill;
        ctx.fill();
      }

      // Highlight nearest particle under cursor with a crisp 3D inspector ring
      if (!prefersReducedMotion && pointerRef.current.px > 0) {
        let best = null;
        let bestDistSq = 28 * 28;
        for (let i = 0; i < sorted.length; i++) {
          const pt = sorted[i];
          const dx = pt.sx - pointerRef.current.px;
          const dy = pt.sy - pointerRef.current.py;
          const dSq = dx * dx + dy * dy;
          if (dSq < bestDistSq) {
            bestDistSq = dSq;
            best = pt;
          }
        }
        if (best) {
          ctx.beginPath();
          ctx.arc(best.sx, best.sy, 11, 0, Math.PI * 2);
          ctx.strokeStyle = isDark ? 'rgba(165, 180, 252, 0.85)' : 'rgba(79, 70, 229, 0.85)';
          ctx.lineWidth = 1.5;
          ctx.stroke();

          ctx.beginPath();
          ctx.arc(best.sx, best.sy, 4, 0, Math.PI * 2);
          ctx.fillStyle = isDark ? '#F8FAFC' : '#101828';
          ctx.fill();
        }
      }

      if (!prefersReducedMotion) {
        rafId = requestAnimationFrame(drawFrame);
      }
    };

    if (prefersReducedMotion) {
      drawFrame(0);
    } else {
      rafId = requestAnimationFrame(drawFrame);
    }

    return () => {
      cancelAnimationFrame(rafId);
      if (ro) ro.disconnect();
      window.removeEventListener('resize', resize);
    };
  }, [smoothProgress, prefersReducedMotion]);

  const handlePointerDown = (e) => {
    if (prefersReducedMotion) return;
    pointerRef.current.isDragging = true;
    pointerRef.current.lastX = e.clientX;
    pointerRef.current.lastY = e.clientY;
  };

  const handlePointerMove = (e) => {
    if (prefersReducedMotion) return;
    if (pointerRef.current.isDragging) {
      const dx = e.clientX - pointerRef.current.lastX;
      const dy = e.clientY - pointerRef.current.lastY;
      pointerRef.current.dragRotY += dx * 0.007;
      pointerRef.current.dragRotX = Math.max(
        -0.85,
        Math.min(0.85, pointerRef.current.dragRotX + dy * 0.006)
      );
      pointerRef.current.lastX = e.clientX;
      pointerRef.current.lastY = e.clientY;
      if (!hasDragged) setHasDragged(true);
    }
    const rect = e.currentTarget.getBoundingClientRect();
    pointerRef.current.px = e.clientX - rect.left;
    pointerRef.current.py = e.clientY - rect.top;
    pointerRef.current.tx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    pointerRef.current.ty = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
  };

  const handlePointerUpOrLeave = () => {
    pointerRef.current.isDragging = false;
    pointerRef.current.px = -9999;
    pointerRef.current.py = -9999;
    pointerRef.current.tx = 0;
    pointerRef.current.ty = 0;
  };

  const handleResetView = () => {
    pointerRef.current.dragRotX = 0;
    pointerRef.current.dragRotY = 0;
    setHasDragged(false);
  };

  const handleStageSelect = (stage) => {
    setAutoPlay(false);
    if (!sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    const sectionTop = window.scrollY + rect.top;
    const sectionHeight = sectionRef.current.offsetHeight;
    const vh = window.innerHeight;
    // Matches useScroll offset: ['start 80%', 'end 20%']
    const startY = sectionTop - vh * 0.8;
    const endY = sectionTop + sectionHeight - vh * 0.2;
    const targetY = startY + stage.targetProgress * (endY - startY);
    window.scrollTo({ top: Math.max(0, targetY), behavior: 'smooth' });
  };

  const activeStage = STAGES[activeStageIdx] || STAGES[0];
  const ActiveIcon = activeStage.icon;

  return (
    <section
      ref={sectionRef}
      aria-label="Interactive 3D Data Analytics Morphing Journey"
      className="relative border-t border-slate-200/70 bg-gradient-to-b from-[#F8FAFC] via-white to-[#F8FAFC] lg:h-[260vh] dark:border-slate-800/70 dark:bg-gradient-to-b dark:from-[#0B1120] dark:via-[#0F172A] dark:to-[#0B1120]"
    >
      <div className="mx-auto flex max-w-6xl flex-col justify-center px-4 py-16 sm:px-6 lg:sticky lg:top-0 lg:h-screen lg:px-8 lg:py-0">
        {/* Top Heading Row */}
        <div className="mb-5 flex flex-col gap-3 sm:mb-6 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#6366F1]/25 bg-[#6366F1]/[0.06] px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#4F46E5] dark:border-[#6366F1]/35 dark:bg-[#6366F1]/10 dark:text-[#A5B4FC]">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#6366F1] opacity-70" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#6366F1]" />
              </span>
              3D Scroll Transformation
            </span>
            <h2 className="mt-2.5 font-display text-2xl font-bold tracking-tight text-[#101828] sm:text-3xl lg:text-4xl dark:text-[#F8FAFC]">
              From Raw Data to Clear Insight
            </h2>
          </div>

          <p className="max-w-sm text-xs leading-relaxed text-[#64748B] sm:text-sm dark:text-[#94A3B8]">
            Keep scrolling to watch <span className="font-semibold text-[#111827] dark:text-[#E2E8F0]">216 3D data points</span> morph from chaos into tables, wave terrain, and a regression trend line.
          </p>
        </div>

        {/* Main 3D Canvas Stage */}
        <div
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUpOrLeave}
          onPointerLeave={handlePointerUpOrLeave}
          className="relative h-[380px] w-full touch-pan-y overflow-hidden rounded-3xl border border-slate-200/90 bg-gradient-to-br from-[#F8FAFC] via-white to-[#EEF2FF]/70 shadow-[0_24px_70px_rgba(16,24,40,0.08)] sm:h-[440px] lg:h-[58vh] dark:border-slate-800 dark:from-[#0B1120] dark:via-[#0F172A] dark:to-[#1E1B4B]/45 dark:shadow-[0_24px_70px_rgba(0,0,0,0.5)]"
        >
          {/* Ambient radial spotlights */}
          <div
            className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-[#6366F1]/12 blur-3xl dark:bg-[#6366F1]/22"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-[#3B82F6]/12 blur-3xl dark:bg-[#8B5CF6]/20"
            aria-hidden="true"
          />

          {/* Live 3D Particle Canvas */}
          <canvas
            ref={canvasRef}
            className="relative z-10 block h-full w-full cursor-grab active:cursor-grabbing"
          />

          {/* Top-left floating active stage badge */}
          <div className="pointer-events-none absolute left-4 top-4 z-20 max-w-[300px] rounded-2xl border border-slate-200/80 bg-white/85 px-4 py-3 shadow-sm backdrop-blur-md sm:left-6 sm:top-6 dark:border-slate-700/80 dark:bg-[#0B1120]/80">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStage.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22 }}
              >
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#6366F1] to-[#3B82F6] text-white shadow-xs">
                    <ActiveIcon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0 leading-tight">
                    <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#6366F1] dark:text-[#A5B4FC]">
                      Stage {activeStage.step} / 04 · {activeStage.badge}
                    </p>
                    <p className="truncate font-display text-sm font-bold text-[#101828] dark:text-[#F8FAFC]">
                      {activeStage.title}
                    </p>
                  </div>
                </div>
                <p className="mt-2 hidden text-[11px] leading-relaxed text-[#64748B] sm:block dark:text-[#94A3B8]">
                  {activeStage.description}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Top-right controls: Reset View + Auto-Tour */}
          <div className="absolute right-4 top-4 z-20 flex flex-wrap items-center justify-end gap-2 sm:right-5 sm:top-5">
            {hasDragged && !prefersReducedMotion && (
              <button
                type="button"
                onClick={handleResetView}
                aria-label="Reset 3D camera view"
                className="inline-flex items-center gap-1 rounded-full border border-slate-200/80 bg-white/85 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#334155] backdrop-blur-md transition-colors hover:border-[#6366F1]/50 hover:text-[#4F46E5] dark:border-slate-700/80 dark:bg-[#0B1120]/80 dark:text-[#E2E8F0]"
              >
                <RotateCcw className="h-3 w-3" aria-hidden="true" />
                <span>Reset</span>
              </button>
            )}
            {!prefersReducedMotion && (
              <button
                type="button"
                onClick={() => setAutoPlay((prev) => !prev)}
                aria-label={autoPlay ? 'Pause 3D auto-tour' : 'Play 3D auto-tour'}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[10px] font-semibold uppercase tracking-wider backdrop-blur-md transition-colors ${
                  autoPlay
                    ? 'border-[#6366F1] bg-[#6366F1] text-white shadow-xs'
                    : 'border-slate-200/80 bg-white/85 text-[#334155] hover:border-[#6366F1]/50 hover:text-[#4F46E5] dark:border-slate-700/80 dark:bg-[#0B1120]/80 dark:text-[#E2E8F0]'
                }`}
              >
                {autoPlay ? <Pause className="h-3 w-3" aria-hidden="true" /> : <Play className="h-3 w-3" aria-hidden="true" />}
                <span>{autoPlay ? 'Playing' : 'Auto-Tour'}</span>
              </button>
            )}
            <span className="pointer-events-none hidden rounded-full border border-slate-200/80 bg-white/80 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#64748B] backdrop-blur-md md:inline-block dark:border-slate-700/80 dark:bg-[#0B1120]/75 dark:text-[#94A3B8]">
              Drag to orbit 3D
            </span>
          </div>

          {/* Bottom scroll progress bar inside stage */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-1 bg-slate-200/50 dark:bg-slate-800/70">
            <motion.div
              style={{
                scaleX: prefersReducedMotion ? 0.62 : smoothProgress,
                transformOrigin: '0% 50%',
              }}
              className="h-full w-full bg-gradient-to-r from-[#6366F1] via-[#3B82F6] to-[#8B5CF6]"
            />
          </div>
        </div>

        {/* Bottom 4-Stage Interactive Selector Strip */}
        <div className="mt-4 grid grid-cols-2 gap-2.5 sm:mt-5 lg:grid-cols-4">
          {STAGES.map((stage, idx) => {
            const Icon = stage.icon;
            const isActive = idx === activeStageIdx;
            const isPassed = idx < activeStageIdx;
            return (
              <button
                key={stage.id}
                type="button"
                onClick={() => handleStageSelect(stage)}
                aria-pressed={isActive}
                className={`flex items-center gap-2.5 rounded-xl border px-3.5 py-2.5 text-left transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6366F1] ${
                  isActive
                    ? 'border-[#6366F1]/50 bg-[#6366F1]/[0.07] shadow-xs dark:border-[#6366F1]/55 dark:bg-[#6366F1]/15'
                    : isPassed
                    ? 'border-slate-200 bg-white/90 opacity-85 hover:border-[#6366F1]/35 hover:opacity-100 dark:border-slate-800 dark:bg-[#111827]/80'
                    : 'border-slate-200/70 bg-white/60 opacity-65 hover:border-[#6366F1]/35 hover:opacity-100 dark:border-slate-800/70 dark:bg-[#111827]/50'
                }`}
              >
                <span
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs transition-colors ${
                    isActive
                      ? 'bg-[#6366F1] text-white'
                      : 'bg-slate-100 text-[#64748B] dark:bg-slate-800 dark:text-[#94A3B8]'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <div className="min-w-0 leading-tight">
                  <p className="truncate font-display text-xs font-bold text-[#101828] dark:text-[#F8FAFC]">
                    {stage.step} · {stage.title}
                  </p>
                  <p className="hidden truncate text-[10px] text-[#64748B] sm:block dark:text-[#94A3B8]">
                    {stage.subtitle}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
