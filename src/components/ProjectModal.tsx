import { X } from 'lucide-react';
import { useEffect } from 'react';
import type { ProjectItem } from '../data/portfolioData';
import { ProjectVisual } from './ProjectVisuals';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="no-print fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/60 p-4 backdrop-blur-xs sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-zinc-200 bg-white shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Sticky Modal Header */}
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-zinc-200 bg-white/95 px-6 py-5 backdrop-blur-xs sm:px-8">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500">
              <span>{project.category}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">{project.year}</span>
              <span aria-hidden="true">·</span>
              <span>{project.clientContext}</span>
            </div>
            <h3
              id="project-modal-title"
              className="mt-1.5 font-display text-xl font-bold text-zinc-900 sm:text-2xl"
            >
              {project.title}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup rincian proyek"
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-700 transition-colors hover:bg-zinc-100 hover:text-zinc-900 focus-visible:outline-2 focus-visible:outline-zinc-900 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="space-y-8 p-6 sm:p-8">
          {/* Visual & Metrics Row */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="overflow-hidden rounded-xl border border-zinc-200 bg-zinc-50 lg:col-span-7">
              <div className="aspect-[5/3] w-full">
                <ProjectVisual type={project.visualType} />
              </div>
            </div>

            <div className="flex flex-col justify-between gap-4 lg:col-span-5">
              <div className="divide-y divide-zinc-200 rounded-xl border border-zinc-200 bg-zinc-50">
                {project.metrics.map((metric) => (
                  <div key={metric.label} className="px-4 py-3.5">
                    <p className="text-xs text-zinc-500">{metric.label}</p>
                    <p className="mt-0.5 font-mono text-lg font-semibold text-zinc-900 tabular-nums">
                      {metric.value}
                    </p>
                  </div>
                ))}
              </div>

              <div className="rounded-xl border border-zinc-200 bg-white px-4 py-3.5">
                <p className="text-xs font-medium text-zinc-500">Standar &amp; Kerangka Acuan</p>
                <p className="mt-1 text-xs font-medium text-zinc-800">
                  {project.standards.join(' · ')}
                </p>
              </div>
            </div>
          </div>

          {/* Challenge & Methodology */}
          <div className="grid grid-cols-1 gap-8 border-t border-zinc-200 pt-6 md:grid-cols-12">
            <div className="md:col-span-5">
              <h4 className="font-display text-sm font-semibold text-zinc-900">
                Konteks &amp; Permasalahan
              </h4>
              <p className="mt-2.5 text-sm leading-relaxed text-zinc-600">
                {project.challenge}
              </p>
            </div>

            <div className="md:col-span-7">
              <h4 className="font-display text-sm font-semibold text-zinc-900">
                Pendekatan &amp; Metodologi Kerja
              </h4>
              <ol className="mt-2.5 space-y-2.5 text-sm leading-relaxed text-zinc-700">
                {project.methodology.map((step, index) => (
                  <li key={index} className="flex gap-3">
                    <span className="mt-0.5 font-mono text-xs text-zinc-400 tabular-nums">
                      0{index + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          {/* Interactive Sample Table */}
          <div className="border-t border-zinc-200 pt-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h4 className="font-display text-sm font-semibold text-zinc-900">
                {project.sampleTableTitle}
              </h4>
              <span className="text-xs text-zinc-500">Simulasi Kertas Kerja</span>
            </div>

            <div className="mt-3 overflow-x-auto rounded-xl border border-zinc-200">
              <table className="w-full min-w-[600px] border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-zinc-200 bg-zinc-50 text-zinc-600">
                    {project.sampleColumns.map((col, idx) => (
                      <th
                        key={col}
                        className={`px-4 py-3 font-medium ${idx >= 2 ? 'text-right' : ''}`}
                      >
                        {col}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-200 bg-white">
                  {project.sampleRows.map((row) => (
                    <tr key={row.code} className="hover:bg-zinc-50/70">
                      <td className="px-4 py-3 font-mono text-zinc-500 tabular-nums whitespace-nowrap">
                        {row.code}
                      </td>
                      <td className="px-4 py-3 font-medium text-zinc-900">
                        {row.accountOrItem}
                      </td>
                      <td className="px-4 py-3 text-right font-mono text-zinc-700 tabular-nums whitespace-nowrap">
                        {row.beforeOrCommercial}
                      </td>
                      <td className="px-4 py-3 text-right font-mono text-zinc-700 tabular-nums whitespace-nowrap">
                        {row.afterOrFiscal}
                      </td>
                      <td className="px-4 py-3 text-right font-mono font-medium text-zinc-900 tabular-nums whitespace-nowrap">
                        {row.varianceOrNote}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
