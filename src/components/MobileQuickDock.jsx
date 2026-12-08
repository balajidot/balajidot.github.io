import { Download, MessageCircle, Phone } from 'lucide-react';
import { useEffect, useState } from 'react';
import { PROFILE } from '../data/portfolioData';

/**
 * Compact sticky bottom action bar on mobile viewports once scrolled past hero.
 */
export default function MobileQuickDock() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShow(window.scrollY > 360);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!show) return null;

  return (
    <div className="fixed bottom-3 left-1/2 z-40 w-[calc(100%-24px)] max-w-sm -translate-x-1/2 md:hidden">
      <div className="tab-swap grid grid-cols-3 gap-1.5 rounded-2xl border border-zinc-800 bg-zinc-950/95 p-1.5 text-white shadow-2xl backdrop-blur-md">
        <a
          href={`tel:+${PROFILE.phoneRaw}`}
          className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-xl text-xs font-semibold text-zinc-100 active:bg-zinc-800"
        >
          <Phone className="h-3.5 w-3.5" />
          Call
        </a>
        <a
          href={PROFILE.whatsappUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-xl bg-emerald-600 text-xs font-semibold text-white active:bg-emerald-700"
        >
          <MessageCircle className="h-3.5 w-3.5" />
          WhatsApp
        </a>
        <a
          href={PROFILE.resumeUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-xl bg-white text-xs font-bold text-zinc-950 active:bg-zinc-200"
        >
          <Download className="h-3.5 w-3.5" />
          Resume
        </a>
      </div>
    </div>
  );
}
