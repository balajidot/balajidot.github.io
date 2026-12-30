import { PROFILE } from '../data/portfolioData';

function tilt(event) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const area = event.currentTarget;
  const { left, top, width, height } = area.getBoundingClientRect();
  const offset = (n) => Math.max(-1, Math.min(1, n * 2 - 1));
  area.style.setProperty('--yaw', offset((event.clientX - left) / width) * 3 + 'deg');
  area.style.setProperty('--pitch', offset((event.clientY - top) / height) * -1.6 + 'deg');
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
      <h1>BALAJI R</h1>
      <img
        src={PROFILE.photoUrl}
        srcSet={`/balaji-768.webp 768w, ${PROFILE.photoUrl} 1440w`}
        sizes="(max-width: 760px) min(90vw, 540px), min(45vw, 585px)"
        width="1440"
        height="1440"
        fetchPriority="high"
        draggable="false"
        alt="Balaji R"
      />
    </div>
  );
}
