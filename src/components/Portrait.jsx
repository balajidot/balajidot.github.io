import { CodeXml } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

function tilt(event) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const area = event.currentTarget;
  const { left, top, width, height } = area.getBoundingClientRect();
  const offset = (n) => Math.max(-1, Math.min(1, n * 2 - 1));
  area.style.setProperty('--yaw', offset((event.clientX - left) / width) * 11 + 'deg');
  area.style.setProperty('--pitch', offset((event.clientY - top) / height) * -9 + 'deg');
}

function reset(event) {
  event.currentTarget.style.removeProperty('--yaw');
  event.currentTarget.style.removeProperty('--pitch');
}

export default function Portrait() {
  return (
    <div
      className="portrait"
      onPointerMove={tilt}
      onPointerDown={tilt}
      onPointerUp={reset}
      onPointerCancel={reset}
      onPointerLeave={reset}
    >
      <div className="portrait-scene">
        <div className="rim" />
        <div className="frame">
          <img
            src={PROFILE.photoUrl}
            width="1440"
            height="1440"
            fetchPriority="high"
            draggable="false"
            alt="Balaji R"
          />
        </div>
        <div className="tile code" aria-hidden="true">
          <CodeXml strokeWidth={2.6} />
        </div>
        <div className="tile flutter" aria-hidden="true">
          <svg viewBox="0 0 40 48">
            <path fill="#45c6fa" d="M1 25 25 1h13L7.5 31.5Z" />
            <path fill="#085698" d="m12 36 6.5-6.5L36 47H23Z" />
            <path fill="#14aef5" d="M12 36 25 23h13L18.5 42.5Z" />
            <path fill="#0975c4" d="m12 36 6.5-6.5L25 36l-6.5 6.5Z" />
          </svg>
        </div>
      </div>
    </div>
  );
}
