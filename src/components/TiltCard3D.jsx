import { useEffect, useRef, useState } from 'react';

/**
 * Executive 3D perspective tilt wrapper that activates only on
 * fine-pointer desktop devices so mobile touch scrolling stays 100% smooth.
 */
export default function TiltCard3D({ children, className = '', maxTilt = 4 }) {
  const cardRef = useRef(null);
  const [canTilt, setCanTilt] = useState(false);
  const [transform, setTransform] = useState('rotateX(0deg) rotateY(0deg) scale3d(1,1,1)');
  const [sheen, setSheen] = useState({ x: 50, y: 50, opacity: 0 });

  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setCanTilt(fine && !reduced);
  }, []);

  const handleMouseMove = (e) => {
    if (!canTilt) return;
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    const rotateY = (px - 0.5) * (maxTilt * 2);
    const rotateX = (0.5 - py) * (maxTilt * 2);

    setTransform(
      `rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.01,1.01,1.01)`
    );
    setSheen({ x: px * 100, y: py * 100, opacity: 1 });
  };

  const handleMouseLeave = () => {
    if (!canTilt) return;
    setTransform('rotateX(0deg) rotateY(0deg) scale3d(1,1,1)');
    setSheen((prev) => ({ ...prev, opacity: 0 }));
  };

  return (
    <div className="perspective-1200 h-full">
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={
          canTilt
            ? {
                transform,
                transition: 'transform 220ms cubic-bezier(0.16, 1, 0.3, 1)',
              }
            : undefined
        }
        className={`relative overflow-hidden rounded-2xl ${canTilt ? 'preserve-3d' : ''} ${className}`}
      >
        {canTilt && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 transition-opacity duration-300"
            style={{
              opacity: sheen.opacity,
              background: `radial-gradient(420px circle at ${sheen.x}% ${sheen.y}%, rgba(24, 24, 27, 0.045), transparent 60%)`,
            }}
          />
        )}
        {children}
      </div>
    </div>
  );
}
