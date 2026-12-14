import { ChevronRight } from 'lucide-react';
import { useState } from 'react';
import { EXPERIENCES } from '../data/portfolioData';

export function ExperienceSection() {
  const [selectedId, setSelectedId] = useState(EXPERIENCES[0].id);
  const activeExp = EXPERIENCES.find((item) => item.id === selectedId) ?? EXPERIENCES[0];

  return (
    <section id="pengalaman" className="border-b border-zinc-200 bg-zinc-50/60">
      <div className="mx-auto max-w-6xl px-6 py-16 lg:py-20">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-medium tracking-wide text-zinc-500">
              01. Rekam Jejak Profesional
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl">
              Pengalaman Kerja &amp; Magang
            </h2>
          </div>
          <p className="max-w-md text-sm text-zinc-600">
            Pilih setiap peran di bawah untuk meninjau tanggung jawab utama, perangkat kerja, dan hasil terukur yang dicapai.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Interactive Role Selector */}
          <div className="flex flex-col gap-2 lg:col-span-5" role="tablist" aria-label="Daftar Pengalaman Kerja">
            {EXPERIENCES.map((exp) => {
              const isSelected = exp.id === activeExp.id;
              return (
                <button
                  key={exp.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedId(exp.id)}
                  className={`group flex w-full items-start justify-between gap-4 rounded-xl border p-4 text-left transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-zinc-900 ${
                    isSelected
                      ? 'border-zinc-900 bg-white shadow-xs'
                      : 'border-zinc-200 bg-white/70 hover:border-zinc-300 hover:bg-white'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500">
                      <span className="font-mono tabular-nums">{exp.period}</span>
                      <span aria-hidden="true">·</span>
                      <span>{exp.type}</span>
                    </div>
                    <p className="mt-1.5 font-display text-base font-semibold text-zinc-900">
                      {exp.role}
                    </p>
                    <p className="mt-0.5 text-xs text-zinc-600">
                      {exp.organization}
                    </p>
                  </div>
                  <ChevronRight
                    className={`mt-1 h-4 w-4 shrink-0 transition-transform duration-150 ${
                      isSelected
                        ? 'translate-x-0.5 text-zinc-900'
                        : 'text-zinc-400 group-hover:text-zinc-600'
                    }`}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>

          {/* Experience Detail Panel */}
          <div
            role="tabpanel"
            aria-label={`Detail ${activeExp.role}`}
            className="rounded-2xl border border-zinc-200 bg-white p-6 sm:p-8 lg:col-span-7"
          >
            <div className="border-b border-zinc-200 pb-5">
              <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500">
                <span className="font-mono tabular-nums">{activeExp.period}</span>
                <span aria-hidden="true">·</span>
                <span>{activeExp.location}</span>
                <span aria-hidden="true">·</span>
                <span>{activeExp.type}</span>
              </div>
              <h3 className="mt-2 font-display text-xl font-bold text-zinc-900">
                {activeExp.role}
              </h3>
              <p className="mt-1 text-sm font-medium text-zinc-600">
                {activeExp.organization}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-zinc-600">
                {activeExp.summary}
              </p>
            </div>

            <div className="mt-6">
              <h4 className="font-display text-xs font-semibold tracking-wide text-zinc-500">
                Lingkup Tanggung Jawab
              </h4>
              <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-zinc-700">
                {activeExp.responsibilities.map((item, idx) => (
                  <li key={idx} className="flex gap-3">
                    <span className="mt-0.5 font-mono text-xs text-zinc-400 tabular-nums">
                      0{idx + 1}
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-6 border-t border-zinc-200 pt-5 sm:grid-cols-2">
              <div>
                <h4 className="font-display text-xs font-semibold tracking-wide text-zinc-500">
                  Hasil Kerja (Deliverables)
                </h4>
                <ul className="mt-2.5 space-y-1.5 text-xs text-zinc-700">
                  {activeExp.deliverables.map((deliv) => (
                    <li key={deliv}>— {deliv}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="font-display text-xs font-semibold tracking-wide text-zinc-500">
                  Perangkat &amp; Standar
                </h4>
                <p className="mt-2.5 text-xs leading-relaxed text-zinc-700">
                  {activeExp.tools.join(' · ')}
                </p>
              </div>
            </div>

            <div className="mt-6 rounded-xl bg-zinc-50 px-4 py-3.5 border border-zinc-200">
              <p className="text-xs font-medium text-zinc-500">Capaian Terukur</p>
              <p className="mt-1 text-sm font-medium text-zinc-900">
                {activeExp.impactMetric}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
