import React, { useEffect, useRef } from 'react';
import { useTheme } from '../hooks/useTheme';

/**
 * WireframeWaves
 * 
 * Lightweight 3D Animated Wireframe Wave Mesh Background.
 * 
 * Performance & Architecture:
 * - Native HTML5 Canvas 2D perspective projection (Zero Three.js / R3F dependencies).
 * - Device Pixel Ratio capped at 1.5 to prevent GPU fill-rate strain on 4K/Retina displays.
 * - Hardware-accelerated trigonometric surface function.
 * - Dynamic column/row resolution based on viewport width (mobile-optimized).
 * - Automatically pauses rendering when the browser tab is hidden (Page Visibility API).
 * - Full `prefers-reduced-motion` compliance (renders a single static frame).
 * - Zero React re-renders during animation (managed entirely via RAF & Canvas refs).
 */
export default function WireframeWaves() {
  const canvasRef = useRef(null);
  const { isDark } = useTheme();
  const isDarkRef = useRef(isDark);

  // Keep isDarkRef in sync without restarting RAF loop
  useEffect(() => {
    isDarkRef.current = isDark;
  }, [isDark]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let animationFrameId = null;
    let width = 0;
    let height = 0;
    let dpr = 1;

    // Check prefers-reduced-motion
    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let prefersReducedMotion = reducedMotionQuery.matches;

    const handleMotionChange = (e) => {
      prefersReducedMotion = e.matches;
      if (prefersReducedMotion && animationFrameId) {
        cancelAnimationFrame(animationFrameId);
        animationFrameId = null;
        renderFrame(0);
      } else if (!prefersReducedMotion && !animationFrameId) {
        lastTime = performance.now();
        animationFrameId = requestAnimationFrame(loop);
      }
    };
    reducedMotionQuery.addEventListener('change', handleMotionChange);

    // Responsive sizing
    const resizeCanvas = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.scale(dpr, dpr);

      if (prefersReducedMotion) {
        renderFrame(0);
      }
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas, { passive: true });

    // 3D Surface & Wave parameters
    let time = 0;
    let lastTime = performance.now();

    // Harmonic wave elevation calculation
    const getWaveElevation = (x, z, t, w) => {
      // Primary slow liquid swell
      const w1 = Math.sin(x * 0.0024 + z * 0.0036 + t * 0.5) * 48;
      // Secondary diagonal crossing fabric fold
      const w2 = Math.cos(x * 0.0042 - z * 0.0028 + t * 0.35) * 28;
      // Tertiary fine fluid wave
      const w3 = Math.sin((x * 0.0065 + z * 0.005) + t * 0.75) * 16;
      // Gentle broad ocean undulation
      const w4 = Math.cos(x * 0.0015 + t * 0.2) * 20;

      // Soft lateral falloff so mesh blends at screen margins
      const normX = Math.min(Math.abs(x) / (w * 0.65), 1);
      const edgeFactor = Math.cos(normX * (Math.PI / 2));

      return (w1 + w2 + w3 + w4) * edgeFactor;
    };

    // Main 3D wireframe render frame
    const renderFrame = (t) => {
      ctx.clearRect(0, 0, width, height);

      const dark = isDarkRef.current;
      const isMobile = width < 768;

      // Dynamic mesh density
      const cols = isMobile ? 24 : 38;
      const rows = isMobile ? 22 : 30;

      // Perspective camera settings
      const centerX = width * 0.5;
      const horizonY = height * 0.48; // horizon placement
      const meshWidth = width * 1.35;
      const fov = 340;
      const cameraDist = 260;
      const pitch = 0.42; // ~24 degree downward tilt
      const cosP = Math.cos(pitch);
      const sinP = Math.sin(pitch);

      const zNear = 70;
      const zFar = 720;

      // Storage for projected points grid
      const grid = [];

      for (let r = 0; r < rows; r++) {
        const rowPoints = [];
        const rRatio = r / (rows - 1);
        // Non-linear depth distribution for natural perspective foreshortening
        const z = zNear + Math.pow(rRatio, 1.35) * (zFar - zNear);

        for (let c = 0; c < cols; c++) {
          const cRatio = c / (cols - 1);
          const x = (cRatio - 0.5) * meshWidth;
          const y = getWaveElevation(x, z, t, meshWidth);

          // 3D Pitch Rotation
          const rotY = y * cosP - z * sinP;
          const rotZ = y * sinP + z * cosP + cameraDist;

          // Perspective Projection
          const scale = fov / Math.max(rotZ, 1);
          const screenX = centerX + x * scale;
          const screenY = horizonY + (rotY + 60) * scale;

          rowPoints.push({
            screenX,
            screenY,
            scale,
            rawY: y,
            zRatio: 1 - rRatio, // 1 at front (near), 0 at back (far)
          });
        }
        grid.push(rowPoints);
      }

      // 1. Draw Transversal (Horizontal) Wave Curves
      for (let r = 0; r < rows; r++) {
        const row = grid[r];
        if (!row || row.length === 0) continue;

        const zFactor = row[0].zRatio; // depth fade (0 = far, 1 = near)

        ctx.beginPath();
        ctx.moveTo(row[0].screenX, row[0].screenY);

        for (let c = 1; c < cols; c++) {
          const prev = row[c - 1];
          const curr = row[c];
          // Midpoint quadratic smoothing for organic liquid curves
          const midX = (prev.screenX + curr.screenX) * 0.5;
          const midY = (prev.screenY + curr.screenY) * 0.5;
          ctx.quadraticCurveTo(prev.screenX, prev.screenY, midX, midY);
        }
        ctx.lineTo(row[cols - 1].screenX, row[cols - 1].screenY);

        // Styling based on Theme and Depth
        if (dark) {
          // Dark Mode: Deep Purple to Electric Violet with Crest Highlights
          const alpha = 0.12 + Math.pow(zFactor, 1.2) * 0.42;
          const peakHighlight = Math.max(0, row[Math.floor(cols / 2)].rawY / 80);

          // Blend from deep purple to bright violet based on wave crest
          if (peakHighlight > 0.3) {
            ctx.strokeStyle = `rgba(216, 180, 254, ${Math.min(alpha + 0.18, 0.75)})`; // Brighter violet highlight
            ctx.lineWidth = Math.max(0.75, 1.35 * row[0].scale);
          } else {
            ctx.strokeStyle = `rgba(168, 85, 247, ${alpha})`; // Subtle purple/violet
            ctx.lineWidth = Math.max(0.65, 1.15 * row[0].scale);
          }
        } else {
          // Light Mode: Soft Translucent Lavender/Violet (Pristine Readability)
          const alpha = 0.05 + Math.pow(zFactor, 1.2) * 0.16;
          ctx.strokeStyle = `rgba(147, 51, 234, ${alpha})`;
          ctx.lineWidth = Math.max(0.6, 0.95 * row[0].scale);
        }

        ctx.stroke();
      }

      // 2. Draw Longitudinal (Vertical) Connecting Wireframe Ribs
      // Draw every column (or every 2nd column on mobile) with softer opacity
      const colStep = isMobile ? 2 : 1;
      for (let c = 0; c < cols; c += colStep) {
        ctx.beginPath();
        ctx.moveTo(grid[0][c].screenX, grid[0][c].screenY);

        for (let r = 1; r < rows; r++) {
          const prev = grid[r - 1][c];
          const curr = grid[r][c];
          const midX = (prev.screenX + curr.screenX) * 0.5;
          const midY = (prev.screenY + curr.screenY) * 0.5;
          ctx.quadraticCurveTo(prev.screenX, prev.screenY, midX, midY);
        }
        ctx.lineTo(grid[rows - 1][c].screenX, grid[rows - 1][c].screenY);

        const centerProximity = 1 - Math.abs(c / (cols - 1) - 0.5) * 1.5;
        const colAlphaMod = Math.max(0.2, centerProximity);

        if (dark) {
          ctx.strokeStyle = `rgba(147, 51, 234, ${0.12 * colAlphaMod + 0.08})`;
          ctx.lineWidth = 0.65;
        } else {
          ctx.strokeStyle = `rgba(168, 85, 247, ${0.06 * colAlphaMod + 0.03})`;
          ctx.lineWidth = 0.55;
        }

        ctx.stroke();
      }
    };

    // Animation Loop
    const loop = (now) => {
      const delta = Math.min(now - lastTime, 40); // Cap delta to prevent jump after backgrounding
      lastTime = now;

      // Slow, organic movement
      time += delta * 0.0006;
      renderFrame(time);

      animationFrameId = requestAnimationFrame(loop);
    };

    // Start loop or render static frame
    if (prefersReducedMotion) {
      renderFrame(0);
    } else {
      animationFrameId = requestAnimationFrame(loop);
    }

    // Page Visibility API: Pause when tab is inactive to preserve 100% CPU/battery
    const handleVisibilityChange = () => {
      if (document.hidden) {
        if (animationFrameId) {
          cancelAnimationFrame(animationFrameId);
          animationFrameId = null;
        }
      } else {
        lastTime = performance.now();
        if (!prefersReducedMotion && !animationFrameId) {
          animationFrameId = requestAnimationFrame(loop);
        }
      }
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);

    // Cleanup on unmount
    return () => {
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resizeCanvas);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      reducedMotionQuery.removeEventListener('change', handleMotionChange);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
    >
      {/* 1. Underlying Soft Radial Gradient Auras for Rich Depth */}
      <div className="absolute -top-32 -left-32 w-[600px] h-[600px] rounded-full bg-[radial-gradient(circle,_rgba(56,189,248,0.08)_0%,_transparent_65%)] dark:bg-[radial-gradient(circle,_rgba(6,182,212,0.10)_0%,_transparent_65%)]" />
      <div className="absolute -top-20 -right-32 w-[550px] h-[550px] rounded-full bg-[radial-gradient(circle,_rgba(236,72,153,0.07)_0%,_transparent_65%)] dark:bg-[radial-gradient(circle,_rgba(236,72,153,0.09)_0%,_transparent_65%)]" />
      <div className="absolute top-[45%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[750px] h-[550px] rounded-full bg-[radial-gradient(ellipse,_rgba(124,58,237,0.06)_0%,_transparent_65%)] dark:bg-[radial-gradient(ellipse,_rgba(147,51,234,0.10)_0%,_transparent_65%)]" />
      <div className="absolute -bottom-32 -right-24 w-[600px] h-[600px] rounded-full bg-[radial-gradient(circle,_rgba(168,85,247,0.07)_0%,_transparent_65%)] dark:bg-[radial-gradient(circle,_rgba(139,92,246,0.10)_0%,_transparent_65%)]" />

      {/* 2. 3D Animated Wireframe Waves Canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full block"
      />
    </div>
  );
}
