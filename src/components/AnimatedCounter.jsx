import { useEffect, useRef, useState } from 'react';

/**
 * Smooth easeOutExpo animated counter for hero metrics.
 */
export default function AnimatedCounter({ target, decimals = 0, suffix = '', durationMs = 1000 }) {
  const ref = useRef(null);
  const [display, setDisplay] = useState(() => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return `${target.toFixed(decimals)}${suffix}`;
    }
    return `${(0).toFixed(decimals)}${suffix}`;
  });

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDisplay(`${target.toFixed(decimals)}${suffix}`);
      return;
    }

    const startTime = performance.now();
    let rafId = 0;

    const tick = (now) => {
      const progress = Math.min((now - startTime) / durationMs, 1);
      const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      const val = target * eased;
      setDisplay(`${val.toFixed(decimals)}${suffix}`);
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [target, decimals, suffix, durationMs]);

  return <span ref={ref}>{display}</span>;
}
