import { useState } from 'react';
import { SKILL_GROUPS, type SkillCategory } from '../data/portfolioData';

const SKILL_FILTERS: SkillCategory[] = [
  'Semua',
  'Akuntansi & Pelaporan',
  'Perpajakan',
  'Audit & Asurans',
  'Sistem & Perangkat',
];

export function SkillsSection() {
  const [selectedCategory, setSelectedCategory] = useState<SkillCategory>('Semua');

  const visibleGroups =
    selectedCategory === 'Semua'
      ? SKILL_GROUPS
      : SKILL_GROUPS.filter((group) => group.category === selectedCategory);

  return (
    <section id="keahlian" className="border-b border-zinc-200 bg-zinc-50/60">
      <div className="mx-auto max-w-6xl px-6 py-16 lg:py-20">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs font-medium tracking-wide text-zinc-500">
              03. Matriks Kompetensi Teknis
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl">
              Daftar Keahlian
            </h2>
            <p className="mt-2 max-w-xl text-sm text-zinc-600">
              Kompetensi inti yang terintegrasi dari pendidikan S1 Akuntansi UNAIR, praktik audit dan pajak, serta sertifikasi profesi.
            </p>
          </div>

          {/* Functional Segmented Filter */}
          <div
            className="flex flex-wrap items-center gap-1 rounded-xl border border-zinc-200 bg-zinc-100 p-1"
            role="group"
            aria-label="Filter bidang keahlian"
          >
            {SKILL_FILTERS.map((filter) => {
              const active = selectedCategory === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setSelectedCategory(filter)}
                  aria-pressed={active}
                  className={`rounded-lg px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-zinc-900 ${
                    active
                      ? 'bg-white text-zinc-900 shadow-xs'
                      : 'text-zinc-600 hover:text-zinc-900'
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {visibleGroups.map((group) => (
            <div
              key={group.id}
              className="flex flex-col rounded-2xl border border-zinc-200 bg-white p-6 sm:p-7"
            >
              <div className="border-b border-zinc-200 pb-4">
                <p className="text-xs text-zinc-500">{group.credentialRef}</p>
                <h3 className="mt-1 font-display text-lg font-bold text-zinc-900">
                  {group.category}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                  {group.description}
                </p>
              </div>

              <ul className="mt-4 divide-y divide-zinc-100">
                {group.skills.map((skill) => (
                  <li
                    key={skill.name}
                    className="flex flex-col justify-between gap-2 py-3.5 sm:flex-row sm:items-start sm:gap-4"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-zinc-900">{skill.name}</p>
                      <p className="mt-0.5 text-xs leading-relaxed text-zinc-500">
                        {skill.context}
                      </p>
                    </div>
                    <span className="shrink-0 font-mono text-xs font-medium text-zinc-700 whitespace-nowrap sm:pt-0.5">
                      {skill.proficiency}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
