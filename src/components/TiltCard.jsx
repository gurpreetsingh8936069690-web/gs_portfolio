import React, { useRef, useEffect } from 'react';

/**
 * TiltCard
 * 
 * Replicates the signature 3D Tilt Card animation from threejs-3-d-portfolio.vercel.app
 * (as seen in Adrian Hajdin's 3D Developer Portfolio / react-tilt).
 * 
 * Performance & Lightweight Highlights:
 * - 0% React re-render overhead: coordinates & transforms are manipulated directly
 *   on the DOM node inside requestAnimationFrame.
 * - Hardware-accelerated 3D perspective with smooth cubic-bezier spring-back.
 * - Dynamic cursor-following glare/sheen highlight.
 * - Auto-disabled on mobile touch devices (pointer: coarse) for 100% native scrolling.
 * - Full `prefers-reduced-motion` compliance.
 */
export default function TiltCard({
  children,
  className = '',
  maxTilt = 8, // Subtle, professional 3D tilt angle (degrees)
  scale = 1.02, // Gentle hover scale
  perspective = 1000,
  speed = 450,
  glare = true,
  ...props
}) {
  const cardRef = useRef(null);
  const glareRef = useRef(null);

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;

    // Disable 3D tilt on touch devices or if user prefers reduced motion
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (isTouch || reducedMotion) return;

    let rafId = null;

    const onMouseMove = (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      // Calculate tilt angles around X and Y axes
      const rotateX = ((y - centerY) / centerY) * -maxTilt;
      const rotateY = ((x - centerX) / centerX) * maxTilt;

      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        card.style.transform = `perspective(${perspective}px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(${scale}, ${scale}, ${scale})`;
        card.style.transition = 'transform 0.08s ease-out';

        if (glare && glareRef.current) {
          glareRef.current.style.opacity = '0.14';
          glareRef.current.style.background = `radial-gradient(circle at ${x}px ${y}px, rgba(255, 255, 255, 0.45) 0%, transparent 65%)`;
          glareRef.current.style.transition = 'opacity 0.15s ease';
        }
      });
    };

    const onMouseLeave = () => {
      if (rafId) cancelAnimationFrame(rafId);
      card.style.transform = `perspective(${perspective}px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
      card.style.transition = `transform ${speed}ms cubic-bezier(0.03, 0.98, 0.52, 0.99)`;

      if (glare && glareRef.current) {
        glareRef.current.style.opacity = '0';
        glareRef.current.style.transition = `opacity ${speed}ms ease`;
      }
    };

    card.addEventListener('mousemove', onMouseMove, { passive: true });
    card.addEventListener('mouseleave', onMouseLeave, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      card.removeEventListener('mousemove', onMouseMove);
      card.removeEventListener('mouseleave', onMouseLeave);
    };
  }, [maxTilt, scale, perspective, speed, glare]);

  return (
    <div
      ref={cardRef}
      className={`relative ${className}`}
      style={{ transformStyle: 'preserve-3d' }}
      {...props}
    >
      {children}
      {glare && (
        <div
          ref={glareRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[inherit] overflow-hidden z-20"
          style={{ opacity: 0 }}
        />
      )}
    </div>
  );
}
