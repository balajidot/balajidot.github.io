import { Download, Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { PROFILE } from '../data/portfolioData';

const NAV_LINKS = [
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'experience', label: 'Experience', href: '#experience' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [activeId, setActiveId] = useState('');

  useEffect(() => {
    const sections = NAV_LINKS.map((l) => document.getElementById(l.id)).filter(Boolean);
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-30% 0px -55% 0px', threshold: [0.1, 0.4] }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-zinc-200/90 bg-[#F7F7F5]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <a href="#top" className="group flex items-center gap-2.5">
          <img
            src={PROFILE.photoUrl}
            alt={PROFILE.name}
            className="h-9 w-9 rounded-full bg-zinc-100 object-cover object-top transition-transform group-hover:scale-105"
          />
          <div>
            <span className="font-display block text-sm font-bold tracking-tight text-zinc-950">
              {PROFILE.name}
            </span>
            <span className="font-mono-label block text-[10px] font-semibold text-zinc-500">
              FLUTTER • FULL-STACK
            </span>
          </div>
        </a>

        <nav className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.href}
                href={item.href}
                className={`relative py-1 text-sm transition-colors ${
                  isActive
                    ? 'font-semibold text-zinc-950'
                    : 'font-medium text-zinc-600 hover:text-zinc-950'
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute bottom-0 left-0 right-0 h-[2px] rounded-full bg-zinc-950" />
                )}
              </a>
            );
          })}
          <a
            href={PROFILE.resumeUrl}
            target="_blank"
            rel="noreferrer"
            className="btn-shimmer inline-flex min-h-[38px] items-center gap-2 rounded-lg bg-zinc-950 px-4 py-2 text-xs font-semibold text-white transition active:scale-[0.98] hover:bg-zinc-800"
          >
            <Download className="h-3.5 w-3.5" />
            Resume PDF
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle Menu"
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-300 bg-white text-zinc-900 md:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-zinc-200 bg-white px-4 py-4 md:hidden">
          <div className="flex flex-col gap-1.5">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={`flex min-h-[44px] items-center rounded-lg px-3 text-sm ${
                  activeId === item.id
                    ? 'bg-zinc-100 font-semibold text-zinc-950'
                    : 'font-medium text-zinc-700 hover:bg-zinc-100'
                }`}
              >
                {item.label}
              </a>
            ))}
            <a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-2 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-zinc-950 px-4 py-2.5 text-sm font-semibold text-white"
            >
              <Download className="h-4 w-4" />
              Download Resume PDF
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
