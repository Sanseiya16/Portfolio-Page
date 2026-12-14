import { ArrowUpRight } from 'lucide-react';
import { useState } from 'react';
import { PROJECTS, type ProjectCategory, type ProjectItem } from '../data/portfolioData';
import { ProjectVisual } from './ProjectVisuals';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

const CATEGORIES: ProjectCategory[] = [
  'Semua',
  'Pelaporan & Audit',
  'Perpajakan',
  'Sistem Accurate',
];

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('Semua');

  const filteredProjects =
    activeCategory === 'Semua'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeCategory);

  const countFor = (category: ProjectCategory) =>
    category === 'Semua'
      ? PROJECTS.length
      : PROJECTS.filter((p) => p.category === category).length;

  return (
    <section id="proyek" className="border-b border-zinc-200 bg-white">
      <div className="mx-auto max-w-6xl px-6 py-16 lg:py-20">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs font-medium tracking-wide text-zinc-500">
              02. Studi Kasus &amp; Kertas Kerja
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl">
              Galeri Proyek Pilihan
            </h2>
            <p className="mt-2 max-w-xl text-sm text-zinc-600">
              Kumpulan implementasi sistem akuntansi, kertas kerja audit, dan model kepatuhan pajak. Klik kartu proyek untuk membuka rincian metodologi serta cuplikan tabel kerja.
            </p>
          </div>

          {/* Functional Segmented Filter Buttons */}
          <div
            className="flex flex-wrap items-center gap-1 rounded-xl border border-zinc-200 bg-zinc-100 p-1"
            role="group"
            aria-label="Filter kategori proyek"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  aria-pressed={isActive}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-zinc-900 ${
                    isActive
                      ? 'bg-white text-zinc-900 shadow-xs'
                      : 'text-zinc-600 hover:text-zinc-900'
                  }`}
                >
                  <span>{category}</span>
                  <span className="font-mono text-[11px] text-zinc-400 tabular-nums">
                    {countFor(category)}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Project Gallery Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project) => (
            <button
              key={project.id}
              type="button"
              onClick={() => onSelectProject(project)}
              className="group flex flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white text-left transition-all duration-150 hover:border-zinc-400 focus-visible:outline-2 focus-visible:outline-zinc-900 cursor-pointer"
            >
              <div className="aspect-[5/3] w-full overflow-hidden border-b border-zinc-200 bg-zinc-50 transition-transform duration-200 group-hover:scale-[1.01]">
                <ProjectVisual type={project.visualType} />
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="flex items-center gap-2 text-xs text-zinc-500">
                    <span>{project.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">{project.year}</span>
                  </div>

                  <h3 className="mt-2 font-display text-lg font-semibold leading-snug text-zinc-900 group-hover:text-zinc-700">
                    {project.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-zinc-600">
                    {project.summary}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-zinc-100 pt-4">
                  <div>
                    <p className="text-[11px] text-zinc-500">{project.metrics[0].label}</p>
                    <p className="font-mono text-sm font-semibold text-zinc-900 tabular-nums">
                      {project.metrics[0].value}
                    </p>
                  </div>

                  <span className="inline-flex items-center gap-1 text-xs font-medium text-zinc-700 group-hover:text-zinc-900">
                    <span>Buka Studi Kasus</span>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
