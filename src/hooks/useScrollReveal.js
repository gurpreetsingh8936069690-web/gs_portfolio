import { useEffect } from 'react';

/**
 * useScrollReveal Hook
 * 
 * Featherweight, high-performance scroll reveal system.
 * Uses passive IntersectionObserver with zero layout thrashing or GPU memory leaks.
 */
export function useScrollReveal() {
  useEffect(() => {
    // If user prefers reduced motion, reveal everything immediately
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mediaQuery.matches) {
      document.querySelectorAll('[data-sr]').forEach((el) => {
        el.classList.add('sr-revealed');
      });
      return;
    }

    const observerCallback = (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const rawDelay = parseInt(el.getAttribute('data-sr-delay') || '0', 10);
          // Cap delay at 200ms to eliminate any perception of sluggishness/buffering
          const delay = Math.min(rawDelay, 200);

          if (delay > 0) {
            setTimeout(() => {
              el.classList.add('sr-revealed');
            }, delay);
          } else {
            el.classList.add('sr-revealed');
          }

          // Unobserve immediately to free observer thread
          observer.unobserve(el);
        }
      });
    };

    const observerOptions = {
      root: null,
      rootMargin: '0px 0px -15px 0px',
      threshold: 0.04,
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    const elements = document.querySelectorAll('[data-sr]');
    elements.forEach((el) => {
      // If element is already visible above the fold on initial load, reveal immediately
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0) {
        el.classList.add('sr-revealed');
      } else {
        observer.observe(el);
      }
    });

    // Fallback safety timer: ensure all elements are visible within 1.5s
    const safetyTimer = setTimeout(() => {
      document.querySelectorAll('[data-sr]:not(.sr-revealed)').forEach((el) => {
        el.classList.add('sr-revealed');
      });
    }, 1500);

    return () => {
      clearTimeout(safetyTimer);
      observer.disconnect();
    };
  }, []);
}
