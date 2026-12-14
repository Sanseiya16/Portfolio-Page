import { Check, Copy, Printer, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { CERTIFICATIONS, EXPERIENCES, PROFILE, SKILL_GROUPS } from '../data/portfolioData';

interface CvModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function CvModal({ isOpen, onClose }: CvModalProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleCopyUrl = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/60 p-4 backdrop-blur-xs sm:p-6 print:static print:bg-white print:p-0"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cv-modal-title"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-zinc-200 bg-white shadow-xl print:max-h-none print:border-0 print:shadow-none"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Sticky Actions Bar */}
        <div className="no-print sticky top-0 z-10 flex flex-wrap items-center justify-between gap-3 border-b border-zinc-200 bg-white/95 px-6 py-4 backdrop-blur-xs sm:px-8">
          <h3 id="cv-modal-title" className="font-display text-base font-bold text-zinc-900">
            Ringkasan Profil &amp; Daftar Riwayat Hidup
          </h3>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleCopyUrl}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-xs font-medium text-zinc-700 hover:bg-zinc-50 cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-zinc-900" aria-hidden="true" />
                  <span>Tautan Disalin</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5 text-zinc-500" aria-hidden="true" />
                  <span>Salin Tautan</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-zinc-900 px-3.5 py-1.5 text-xs font-medium text-white hover:bg-zinc-700 cursor-pointer"
            >
              <Printer className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Cetak / Simpan PDF</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup ringkasan CV"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-200 text-zinc-700 hover:bg-zinc-100 cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Printable Document Body */}
        <div className="space-y-7 p-6 sm:p-8">
          <header className="border-b border-zinc-200 pb-5">
            <h2 className="font-display text-2xl font-bold text-zinc-900">
              {PROFILE.name}
            </h2>
            <p className="mt-1 text-sm font-medium text-zinc-600">
              {PROFILE.degree} · {PROFILE.location}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-zinc-600">{PROFILE.bio}</p>
          </header>

          <section>
            <h4 className="font-display text-xs font-semibold tracking-wide text-zinc-500">
              Pendidikan &amp; Sertifikasi
            </h4>
            <div className="mt-3 divide-y divide-zinc-200 border-t border-b border-zinc-200">
              {CERTIFICATIONS.map((cert) => (
                <div
                  key={cert.id}
                  className="flex flex-col justify-between gap-1 py-3 sm:flex-row sm:items-center"
                >
                  <div>
                    <p className="text-sm font-semibold text-zinc-900">{cert.title}</p>
                    <p className="text-xs text-zinc-500">{cert.issuer}</p>
                  </div>
                  <span className="font-mono text-xs text-zinc-600 tabular-nums">
                    {cert.code} · {cert.year}
                  </span>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h4 className="font-display text-xs font-semibold tracking-wide text-zinc-500">
              Pengalaman Kerja &amp; Magang
            </h4>
            <div className="mt-3 space-y-4">
              {EXPERIENCES.map((exp) => (
                <div key={exp.id} className="border-b border-zinc-100 pb-4 last:border-0 last:pb-0">
                  <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                    <p className="text-sm font-semibold text-zinc-900">{exp.role}</p>
                    <span className="font-mono text-xs text-zinc-500 tabular-nums">
                      {exp.period}
                    </span>
                  </div>
                  <p className="text-xs text-zinc-600">
                    {exp.organization} · {exp.location}
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-zinc-600">
                    {exp.impactMetric}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h4 className="font-display text-xs font-semibold tracking-wide text-zinc-500">
              Ringkasan Kompetensi Teknis
            </h4>
            <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {SKILL_GROUPS.map((group) => (
                <div key={group.id} className="rounded-xl border border-zinc-200 bg-zinc-50 p-4">
                  <p className="text-xs font-semibold text-zinc-900">{group.category}</p>
                  <p className="mt-1.5 text-xs leading-relaxed text-zinc-600">
                    {group.skills.map((s) => s.name).join(' · ')}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
