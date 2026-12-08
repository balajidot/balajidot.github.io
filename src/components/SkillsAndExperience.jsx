import { Briefcase, GraduationCap, Languages, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { EDUCATION, EXPERIENCE, SKILL_GROUPS, SKILL_PROOFS } from '../data/portfolioData';
import Reveal from './Reveal';
import TiltCard3D from './TiltCard3D';

export default function SkillsAndExperience() {
  const [selectedSkill, setSelectedSkill] = useState('Flutter');

  return (
    <>
      {/* Skills */}
      <section id="skills" className="relative mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <Reveal>
          <div className="mb-6 flex flex-col justify-between gap-3 border-b border-zinc-200 pb-5 sm:flex-row sm:items-end">
            <div>
              <span className="font-mono-label text-xs font-semibold tracking-widest text-emerald-700 uppercase">
                02 / Technical Stack
              </span>
              <h2 className="font-display mt-2 text-2xl font-bold tracking-tight text-zinc-950 sm:text-4xl">
                Engineering Capabilities
              </h2>
            </div>
            <span className="text-xs font-medium text-zinc-500">
              Tap any skill below to view production usage
            </span>
          </div>

          {/* Interactive Skill Proof Banner */}
          <div
            key={selectedSkill}
            className="tab-swap pro-card mb-6 flex flex-col gap-1.5 rounded-xl px-4 py-3 sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="flex items-center gap-2 text-xs font-bold text-zinc-950">
              <Sparkles className="h-3.5 w-3.5 shrink-0 text-emerald-600" />
              <span>{selectedSkill}</span>
            </div>
            <p className="text-xs text-zinc-600 sm:text-right">
              {SKILL_PROOFS[selectedSkill] || 'Applied across production mobile and web builds.'}
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {SKILL_GROUPS.map((group, idx) => (
            <Reveal key={group.title} delayMs={idx * 60} className="min-w-0">
              <TiltCard3D maxTilt={3.5} className="pro-card h-full p-5 sm:p-6">
                <div className="preserve-3d">
                  <div className="font-mono-label text-[11px] font-semibold text-zinc-500">
                    {group.code}
                  </div>
                  <h3 className="z-depth-20 font-display mt-1 text-lg font-bold text-zinc-950">
                    {group.title}
                  </h3>
                  <div className="z-depth-35 mt-4 flex flex-wrap gap-2">
                    {group.items.map((skill) => {
                      const isActive = selectedSkill === skill;
                      return (
                        <button
                          key={skill}
                          type="button"
                          onClick={() => setSelectedSkill(skill)}
                          className={`min-h-[34px] rounded-md px-2.5 py-1 text-xs font-medium transition active:scale-[0.97] ${
                            isActive
                              ? 'border border-zinc-950 bg-zinc-950 text-white'
                              : 'border border-zinc-200 bg-zinc-50 text-zinc-800 hover:border-zinc-400'
                          }`}
                        >
                          {skill}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </TiltCard3D>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Experience & Education */}
      <section id="experience" className="relative mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <Reveal>
          <div className="mb-8 border-b border-zinc-200 pb-5">
            <span className="font-mono-label text-xs font-semibold tracking-widest text-emerald-700 uppercase">
              03 / Experience &amp; Education
            </span>
            <h2 className="font-display mt-2 text-2xl font-bold tracking-tight text-zinc-950 sm:text-4xl">
              Professional Background
            </h2>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="relative min-w-0 space-y-5 pl-5 before:absolute before:bottom-3 before:left-1.5 before:top-3 before:w-[2px] before:bg-gradient-to-b before:from-zinc-950 before:via-zinc-300 before:to-transparent lg:col-span-8">
            {EXPERIENCE.map((exp, idx) => (
              <Reveal key={exp.role + exp.org} delayMs={idx * 70}>
                <div className="pro-card relative rounded-2xl p-5 sm:p-6">
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[21px] top-7 h-3 w-3 rounded-full border-2 border-[#F7F7F5] ${
                      idx === 0 ? 'bg-emerald-600 ring-4 ring-emerald-500/20' : 'bg-zinc-800'
                    }`}
                  />
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-2 text-base font-bold text-zinc-950">
                        <Briefcase className="h-4 w-4 text-zinc-700" />
                        {exp.role}
                      </div>
                      <div className="mt-0.5 text-sm font-semibold text-zinc-700">
                        {exp.org} <span className="font-normal text-zinc-500">• {exp.location}</span>
                      </div>
                    </div>
                    <span className="font-mono-label rounded-md border border-zinc-200 bg-zinc-100 px-2.5 py-1 text-xs font-semibold text-zinc-700">
                      {exp.period}
                    </span>
                  </div>
                  <ul className="mt-4 space-y-2 text-sm text-zinc-600">
                    {exp.points.map((pt) => (
                      <li key={pt} className="flex gap-2.5 leading-relaxed">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-zinc-900" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="min-w-0 space-y-5 lg:col-span-4">
            <Reveal delayMs={80}>
              <div className="pro-card rounded-2xl p-5 sm:p-6">
                <div className="flex items-center gap-2 font-mono-label text-xs font-semibold text-zinc-500 uppercase">
                  <GraduationCap className="h-4 w-4 text-zinc-800" />
                  Education
                </div>
                <h3 className="font-display mt-3 text-lg font-bold text-zinc-950">
                  {EDUCATION.degree}
                </h3>
                <p className="mt-1 text-sm text-zinc-600">{EDUCATION.college}</p>
                <div className="mt-4 flex items-center justify-between border-t border-zinc-200 pt-3 text-xs font-semibold">
                  <span className="text-zinc-500">{EDUCATION.period}</span>
                  <span className="text-emerald-700">{EDUCATION.score}</span>
                </div>
              </div>
            </Reveal>

            <Reveal delayMs={140}>
              <div className="pro-card rounded-2xl p-5 sm:p-6">
                <div className="flex items-center gap-2 font-mono-label text-xs font-semibold text-zinc-500 uppercase">
                  <Languages className="h-4 w-4 text-zinc-800" />
                  Languages
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {EDUCATION.languages.map((lang) => (
                    <span
                      key={lang}
                      className="rounded-md border border-zinc-200 bg-zinc-50 px-2.5 py-1 text-xs font-medium text-zinc-800"
                    >
                      {lang}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
