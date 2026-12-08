import { ArrowUpRight, Download, Github, Globe, MapPin, Smartphone } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { HERO_METRICS, PROFILE } from '../data/portfolioData';
import AnimatedCounter from './AnimatedCounter';

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const portraitRef = useRef(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;
    const timer = setInterval(() => {
      setRoleIndex((i) => (i + 1) % PROFILE.roles.length);
    }, 3200);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!fine || reduced) return;

    let rafId = 0;
    const updateParallax = () => {
      rafId = 0;
      if (portraitRef.current) {
        const y = Math.min(window.scrollY, 500);
        portraitRef.current.style.transform = `translate3d(0, ${(-y * 0.055).toFixed(1)}px, 0)`;
      }
    };

    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(updateParallax);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <section
      id="top"
      style={{ isolation: 'isolate' }}
      className="studio-grid relative mx-auto max-w-6xl bg-[#F7F7F5] px-4 pb-10 pt-6 sm:px-6 lg:py-12"
    >
      <div className="grid w-full grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-10">
        {/* Portrait Column — Clean direct child of isolated Hero section so mix-blend-multiply always blends seamlessly */}
        <div className="order-first mx-auto w-full min-w-0 max-w-[200px] sm:max-w-[260px] lg:order-last lg:col-span-5 lg:max-w-[420px]">
          <div className="flex flex-col items-center">
            <img
              ref={portraitRef}
              src={PROFILE.photoUrl}
              alt="Balaji R — Flutter & Full-Stack Developer"
              loading="eager"
              fetchPriority="high"
              className="portrait-seamless w-full select-none object-contain transition-transform duration-500 lg:hover:scale-[1.02]"
            />

            <div className="mt-1 flex flex-wrap items-center justify-center gap-2 lg:mt-0">
              <span className="float-pill inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-white px-3 py-1.5 text-[11px] font-semibold text-zinc-800 shadow-sm">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-600" />
                </span>
                Open to Work
              </span>
              <a
                href={PROFILE.playStore}
                target="_blank"
                rel="noreferrer"
                className="float-pill-delayed inline-flex items-center gap-1.5 rounded-full bg-zinc-950 px-3 py-1.5 text-[11px] font-semibold text-white shadow-sm transition hover:bg-zinc-800"
              >
                <Smartphone className="h-3 w-3 text-emerald-400" />
                300+ Play Store Downloads
              </a>
            </div>
          </div>
        </div>

        {/* Left Editorial Column */}
        <div className="min-w-0 text-center lg:col-span-7 lg:text-left">
          <div className="hero-anim hero-d1 inline-flex max-w-full flex-wrap items-center justify-center gap-2 rounded-full border border-zinc-300 bg-white px-3.5 py-1.5 text-[11px] font-semibold text-zinc-700 shadow-xs sm:text-xs">
            <span className="h-2 w-2 rounded-full bg-emerald-600" />
            B.Sc. Computer Science (2024) • Production App Builder
          </div>

          <h1 className="hero-anim hero-d2 font-display mt-4 text-3xl font-bold tracking-tight text-zinc-950 sm:text-5xl lg:text-[54px] lg:leading-[1.05]">
            Balaji R
          </h1>

          {/* Dynamic Animated Role Rotator */}
          <div className="hero-anim hero-d3 mt-2 min-h-[28px]">
            <p
              key={roleIndex}
              className="tab-swap text-base font-semibold text-zinc-800 sm:text-lg"
            >
              {PROFILE.roles[roleIndex]}
            </p>
          </div>

          <p className="hero-anim hero-d4 mx-auto mt-3 max-w-xl text-sm leading-relaxed text-zinc-600 sm:text-[15px] lg:mx-0">
            {PROFILE.summary}
          </p>

          <div className="hero-anim hero-d4 mt-3.5 flex items-center justify-center gap-2 text-xs font-medium text-zinc-500 lg:justify-start">
            <MapPin className="h-4 w-4 text-zinc-700" />
            <span>{PROFILE.location}</span>
          </div>

          {/* Shimmer + Tactile Arrow Buttons */}
          <div className="hero-anim hero-d5 mt-6 grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap sm:justify-center lg:justify-start">
            <a
              href="#projects"
              className="btn-shimmer group inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-zinc-950 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition active:scale-[0.98] hover:bg-zinc-800 sm:px-5"
            >
              View Work
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>

            <a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-zinc-300 bg-white px-4 py-2.5 text-sm font-semibold text-zinc-900 shadow-xs transition active:scale-[0.98] hover:border-zinc-900"
            >
              <Download className="h-4 w-4" />
              Resume
            </a>

            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-zinc-300 bg-white px-4 py-2.5 text-sm font-semibold text-zinc-800 shadow-xs transition active:scale-[0.98] hover:border-zinc-900"
            >
              <Github className="h-4 w-4" />
              GitHub
            </a>

            <a
              href={PROFILE.website}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-zinc-300 bg-white px-4 py-2.5 text-sm font-semibold text-zinc-800 shadow-xs transition active:scale-[0.98] hover:border-zinc-900"
            >
              <Globe className="h-4 w-4" />
              meenmart.in
            </a>
          </div>

          {/* Animated Metrics Strip */}
          <div className="hero-anim hero-d6 mt-7 grid grid-cols-2 gap-2.5 text-left sm:grid-cols-4 sm:gap-3">
            {HERO_METRICS.map((m) => (
              <div key={m.label} className="pro-card rounded-xl px-3.5 py-3">
                <div className="font-display text-xl font-bold text-zinc-950">
                  <AnimatedCounter
                    target={m.target}
                    decimals={m.decimals}
                    suffix={m.suffix}
                  />
                </div>
                <div className="mt-0.5 text-[11px] font-medium text-zinc-500">
                  {m.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
