import { useEffect, useRef } from 'react';

/**
 * GPU-composited cursor-reactive studio aura active only on desktop pointers.
 */
export default function CursorSpotlight() {
  const orbRef = useRef(null);

  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!fine || reduced) return;

    const target = { x: window.innerWidth * 0.6, y: window.innerHeight * 0.35 };
    const current = { x: target.x, y: target.y };
    let rafId = 0;

    const onMove = (e) => {
      target.x = e.clientX;
      target.y = e.clientY;
    };

    const tick = () => {
      current.x += (target.x - current.x) * 0.1;
      current.y += (target.y - current.y) * 0.1;
      if (orbRef.current) {
        orbRef.current.style.transform = `translate3d(${current.x - 260}px, ${current.y - 260}px, 0)`;
      }
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onMove);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-20 hidden overflow-hidden md:block"
    >
      <div
        ref={orbRef}
        className="h-[520px] w-[520px] rounded-full will-change-transform"
        style={{
          background:
            'radial-gradient(circle, rgba(16, 185, 129, 0.085) 0%, rgba(24, 24, 27, 0.035) 42%, transparent 72%)',
        }}
      />
    </div>
  );
}
