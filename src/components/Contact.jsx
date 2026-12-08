import { Check, Copy, Download, Github, Mail, MessageCircle, Phone } from 'lucide-react';
import { useState } from 'react';
import { PROFILE } from '../data/portfolioData';
import Reveal from './Reveal';

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <section id="contact" className="relative mx-auto max-w-6xl px-4 pb-24 pt-6 sm:px-6 md:pb-14">
      <Reveal>
        <div className="rounded-2xl bg-zinc-950 p-6 text-white shadow-xl sm:p-10">
          <div className="flex flex-col items-start justify-between gap-7 lg:flex-row lg:items-center">
            <div className="max-w-xl">
              <span className="font-mono-label text-xs font-semibold tracking-widest text-emerald-400 uppercase">
                04 / Contact
              </span>
              <h2 className="font-display mt-2 text-2xl font-bold text-white sm:text-3xl">
                Open for Software &amp; Flutter Engineering Roles
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-zinc-300">
                Looking for an engineer who can build and ship Flutter mobile apps, Next.js storefronts, and Supabase backends end-to-end? Reach out directly.
              </p>
            </div>

            <div className="flex w-full flex-col gap-2.5 sm:w-auto sm:min-w-[310px]">
              <div className="flex gap-2">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl bg-white px-4 py-3 text-sm font-bold text-zinc-950 transition active:scale-[0.98] hover:bg-zinc-200"
                >
                  <Mail className="h-4 w-4 shrink-0" />
                  <span className="truncate">{PROFILE.email}</span>
                </a>
                <button
                  type="button"
                  onClick={copyEmail}
                  title="Copy Email"
                  aria-label="Copy Email"
                  className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-zinc-700 bg-zinc-900 px-3 text-zinc-200 transition active:scale-[0.96] hover:border-zinc-500 hover:text-white"
                >
                  {copied ? <Check className="h-4 w-4 text-emerald-400" /> : <Copy className="h-4 w-4" />}
                </button>
              </div>

              <div className="grid grid-cols-3 gap-2">
                <a
                  href={PROFILE.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl border border-zinc-800 bg-zinc-900 px-3 py-2 text-xs font-semibold text-zinc-200 transition active:scale-[0.98] hover:border-emerald-500/60 hover:text-emerald-300"
                >
                  <MessageCircle className="h-3.5 w-3.5 text-emerald-400" />
                  WhatsApp
                </a>
                <a
                  href={`tel:+${PROFILE.phoneRaw}`}
                  className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl border border-zinc-800 bg-zinc-900 px-3 py-2 text-xs font-semibold text-zinc-200 transition active:scale-[0.98] hover:border-zinc-600 hover:text-white"
                >
                  <Phone className="h-3.5 w-3.5" />
                  Call
                </a>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl border border-zinc-800 bg-zinc-900 px-3 py-2 text-xs font-semibold text-zinc-200 transition active:scale-[0.98] hover:border-zinc-600 hover:text-white"
                >
                  <Github className="h-3.5 w-3.5" />
                  GitHub
                </a>
              </div>

              <a
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-4 py-2.5 text-xs font-semibold text-emerald-300 transition active:scale-[0.98] hover:bg-emerald-500/20"
              >
                <Download className="h-3.5 w-3.5" />
                Download Resume (PDF)
              </a>
            </div>
          </div>
        </div>
      </Reveal>

      <footer className="mt-10 flex flex-col items-center justify-between gap-2 border-t border-zinc-200 pt-6 text-xs text-zinc-500 sm:flex-row">
        <span>© {new Date().getFullYear()} {PROFILE.name}</span>
        <span>{PROFILE.location}</span>
      </footer>
    </section>
  );
}
