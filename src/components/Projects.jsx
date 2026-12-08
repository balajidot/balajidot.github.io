import {
  ArrowDown,
  ArrowUpRight,
  CheckCircle2,
  GitBranch,
  Github,
  Globe,
  Layers,
  ScanLine,
  ShieldCheck,
  Smartphone,
} from 'lucide-react';
import { useState } from 'react';
import {
  MEENMART_ARCH_STEPS,
  MEENMART_MODULES,
  MY_PURSE_ARCH_STEPS,
  MY_PURSE_HIGHLIGHTS,
  PROFILE,
} from '../data/portfolioData';
import Reveal from './Reveal';
import TiltCard3D from './TiltCard3D';

function ArchitectureFlow({ steps }) {
  return (
    <div className="tab-swap mt-4 space-y-2">
      {steps.map((step, index) => (
        <div key={step.layer}>
          <div className="rounded-xl border border-zinc-200 bg-[#F9F9F8] p-3">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono-label text-[10px] font-semibold text-emerald-700 uppercase">
                0{index + 1} • {step.layer}
              </span>
              <span className="text-[11px] font-bold text-zinc-950">{step.title}</span>
            </div>
            <p className="mt-1 text-[11.5px] leading-relaxed text-zinc-600">
              {step.detail}
            </p>
          </div>
          {index < steps.length - 1 && (
            <div className="flex justify-center py-0.5 text-zinc-400">
              <ArrowDown className="h-3.5 w-3.5" />
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

export default function Projects() {
  const [activeTab, setActiveTab] = useState(MEENMART_MODULES[0].id);
  const [meenmartView, setMeenmartView] = useState('modules');
  const [purseView, setPurseView] = useState('highlights');

  const currentModule =
    MEENMART_MODULES.find((m) => m.id === activeTab) || MEENMART_MODULES[0];

  return (
    <section id="projects" className="relative mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-14">
      <Reveal>
        <div className="mb-8 flex flex-col justify-between gap-3 border-b border-zinc-200 pb-5 sm:flex-row sm:items-end">
          <div>
            <span className="font-mono-label text-xs font-semibold tracking-widest text-emerald-700 uppercase">
              01 / Selected Engineering Work
            </span>
            <h2 className="font-display mt-2 text-2xl font-bold tracking-tight text-zinc-950 sm:text-4xl">
              Production Systems Built &amp; Shipped
            </h2>
          </div>
          <p className="max-w-md text-sm text-zinc-600">
            Switch between product capabilities and end-to-end system architecture flows for both ecosystems.
          </p>
        </div>
      </Reveal>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8">
        {/* Card 1: MeenMart Ecosystem */}
        <Reveal delayMs={50} className="min-w-0">
          <TiltCard3D className="pro-card flex h-full flex-col justify-between p-5 sm:p-7">
            <div className="preserve-3d min-w-0">
              <div className="z-depth-20 flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-md border border-zinc-200 bg-zinc-100 px-2.5 py-1 text-xs font-semibold text-zinc-800">
                  <Layers className="h-3.5 w-3.5" />
                  5-Product Ecosystem
                </span>
                <span className="font-mono-label text-xs font-semibold text-emerald-700">
                  454 Users • 500+ Downloads
                </span>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
                <h3 className="z-depth-35 font-display text-xl font-bold text-zinc-950 sm:text-2xl">
                  MeenMart — Hyperlocal Commerce
                </h3>
                <button
                  type="button"
                  onClick={() =>
                    setMeenmartView((v) => (v === 'modules' ? 'arch' : 'modules'))
                  }
                  className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border border-zinc-300 bg-white px-2.5 py-1 text-[11px] font-semibold text-zinc-800 transition hover:border-zinc-900"
                >
                  <GitBranch className="h-3.5 w-3.5 text-emerald-700" />
                  {meenmartView === 'modules' ? 'Architecture Flow' : 'View Modules'}
                </button>
              </div>

              <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                Full-stack seafood delivery platform featuring real-time Supabase order pipelines, Deno Edge Function payment verification (Cashfree &amp; Razorpay), and item-level weighing scale proof galleries.
              </p>

              {meenmartView === 'modules' ? (
                <>
                  <div className="z-depth-20 mt-5 flex flex-wrap gap-1.5">
                    {MEENMART_MODULES.map((mod) => {
                      const isActive = mod.id === activeTab;
                      return (
                        <button
                          key={mod.id}
                          type="button"
                          onClick={() => setActiveTab(mod.id)}
                          className={`min-h-[38px] rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-all active:scale-[0.97] ${
                            isActive
                              ? 'bg-zinc-950 text-white shadow-xs'
                              : 'border border-zinc-200 bg-zinc-50 text-zinc-700 hover:border-zinc-400 hover:text-zinc-950'
                          }`}
                        >
                          {mod.name}
                        </button>
                      );
                    })}
                  </div>

                  <div
                    key={activeTab}
                    className="tab-swap z-depth-35 mt-3.5 rounded-xl border border-zinc-200 bg-[#F9F9F8] p-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-display text-sm font-bold text-zinc-950">
                        {currentModule.name}
                      </span>
                      <span className="font-mono-label rounded bg-zinc-200/80 px-2 py-0.5 text-[10.5px] font-semibold text-zinc-700">
                        {currentModule.badge}
                      </span>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-zinc-600">
                      {currentModule.summary}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {currentModule.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-zinc-200 bg-white px-2 py-0.5 text-[11px] font-medium text-zinc-800"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </>
              ) : (
                <ArchitectureFlow steps={MEENMART_ARCH_STEPS} />
              )}
            </div>

            <div className="z-depth-20 mt-6 grid grid-cols-2 gap-2.5 border-t border-zinc-200 pt-4 sm:flex sm:flex-wrap sm:items-center sm:gap-3">
              <a
                href={PROFILE.playStore}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-lg bg-zinc-950 px-3.5 py-2 text-xs font-semibold text-white transition active:scale-[0.98] hover:bg-zinc-800"
              >
                <Smartphone className="h-3.5 w-3.5" />
                Google Play
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href={PROFILE.website}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-lg border border-zinc-300 bg-white px-3.5 py-2 text-xs font-semibold text-zinc-900 transition active:scale-[0.98] hover:border-zinc-900"
              >
                <Globe className="h-3.5 w-3.5" />
                meenmart.in
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </TiltCard3D>
        </Reveal>

        {/* Card 2: My Purse */}
        <Reveal delayMs={120} className="min-w-0">
          <TiltCard3D className="pro-card flex h-full flex-col justify-between p-5 sm:p-7">
            <div className="preserve-3d min-w-0">
              <div className="z-depth-20 flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-md border border-zinc-200 bg-zinc-100 px-2.5 py-1 text-xs font-semibold text-zinc-800">
                  <ScanLine className="h-3.5 w-3.5" />
                  Offline-First AI &amp; OCR
                </span>
                <span className="inline-flex items-center gap-1 font-mono-label text-xs font-semibold text-emerald-700">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Biometric Lock
                </span>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
                <h3 className="z-depth-35 font-display text-xl font-bold text-zinc-950 sm:text-2xl">
                  My Purse — AI Finance Manager
                </h3>
                <button
                  type="button"
                  onClick={() =>
                    setPurseView((v) => (v === 'highlights' ? 'arch' : 'highlights'))
                  }
                  className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border border-zinc-300 bg-white px-2.5 py-1 text-[11px] font-semibold text-zinc-800 transition hover:border-zinc-900"
                >
                  <GitBranch className="h-3.5 w-3.5 text-emerald-700" />
                  {purseView === 'highlights' ? 'Architecture Flow' : 'Key Highlights'}
                </button>
              </div>

              <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                Smart personal money manager combining on-device Google ML Kit OCR, Syncfusion PDF bank statement parsing, Isar local NoSQL speed, and bidirectional Cloud Firestore sync.
              </p>

              {purseView === 'highlights' ? (
                <div className="tab-swap z-depth-35 mt-5 space-y-2.5">
                  {MY_PURSE_HIGHLIGHTS.map((item) => (
                    <div
                      key={item.title}
                      className="rounded-xl border border-zinc-200 bg-[#F9F9F8] p-3"
                    >
                      <div className="flex items-center gap-2 text-xs font-bold text-zinc-950">
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-600" />
                        {item.title}
                      </div>
                      <p className="mt-1 pl-5 text-[11.5px] leading-relaxed text-zinc-600">
                        {item.detail}
                      </p>
                    </div>
                  ))}
                </div>
              ) : (
                <ArchitectureFlow steps={MY_PURSE_ARCH_STEPS} />
              )}
            </div>

            <div className="z-depth-20 mt-6 flex flex-col gap-3 border-t border-zinc-200 pt-4 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
              <div className="flex flex-wrap gap-1.5">
                {['Flutter', 'Isar DB', 'Firestore', 'ML Kit OCR', 'Syncfusion PDF'].map((t) => (
                  <span
                    key={t}
                    className="rounded-md border border-zinc-200 bg-zinc-100 px-2 py-0.5 text-[11px] font-medium text-zinc-800"
                  >
                    {t}
                  </span>
                ))}
              </div>
              <a
                href={PROFILE.myPurseRepo}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-lg bg-zinc-950 px-3.5 py-2 text-xs font-semibold text-white transition active:scale-[0.98] hover:bg-zinc-800"
              >
                <Github className="h-3.5 w-3.5" />
                View Repo
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </TiltCard3D>
        </Reveal>
      </div>
    </section>
  );
}
