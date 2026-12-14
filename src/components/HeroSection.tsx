import { ArrowDownRight, FileText } from 'lucide-react';
import { useState } from 'react';
import { PROFILE } from '../data/portfolioData';

interface HeroSectionProps {
  onOpenCv: () => void;
}

export function HeroSection({ onOpenCv }: HeroSectionProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <section id="beranda" className="border-b border-zinc-200 bg-white">
      <div className="mx-auto max-w-6xl px-6 py-14 lg:py-20">
        {/* Split-Screen Hero */}
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <p className="text-xs font-medium tracking-wide text-zinc-500">
                {PROFILE.kicker}
              </p>

              <h1 className="mt-4 max-w-2xl text-balance font-display text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl lg:text-[2.85rem] lg:leading-[1.12]">
                {PROFILE.headline}
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-relaxed text-zinc-600">
                {PROFILE.bio}
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#proyek"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-zinc-900 px-5 py-2.5 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-zinc-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900"
              >
                <span>Jelajahi Galeri Proyek</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={onOpenCv}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-zinc-300 bg-white px-5 py-2.5 text-sm font-medium text-zinc-800 whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-zinc-50 hover:border-zinc-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900 cursor-pointer"
              >
                <FileText className="h-4 w-4 text-zinc-500" aria-hidden="true" />
                <span>Lihat Ringkasan CV</span>
              </button>
            </div>
          </div>

          {/* Portrait Container matching hero height */}
          <div className="lg:col-span-5">
            <div className="relative h-full min-h-[360px] overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-100 lg:min-h-[420px]">
              {!imageError ? (
                <img
                  src={PROFILE.portraitSrc}
                  alt={PROFILE.portraitAlt}
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="h-[449.146px] w-[435.667px] max-w-full object-cover object-top"
                />
              ) : (
                <div className="flex h-full min-h-[360px] flex-col items-center justify-center bg-zinc-100 p-8 text-center">
                  <span className="font-display text-2xl font-semibold text-zinc-800">
                    {PROFILE.name}
                  </span>
                  <span className="mt-2 text-sm text-zinc-500">{PROFILE.degree}</span>
                </div>
              )}

              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-zinc-950/80 via-zinc-950/35 to-transparent p-5 pt-16">
                <p className="font-display text-sm font-semibold text-white">
                  {PROFILE.name}
                </p>
                <p className="mt-0.5 text-xs text-zinc-200">
                  {PROFILE.degree} · {PROFILE.location}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Credential Strip below Hero Split */}
        <div className="mt-12 grid grid-cols-1 divide-y divide-zinc-200 rounded-xl border border-zinc-200 bg-zinc-50 sm:grid-cols-2 sm:divide-y-0 sm:divide-x lg:grid-cols-4">
          {PROFILE.keyCredentials.map((cred) => (
            <div key={cred.label} className="px-5 py-4">
              <p className="font-display text-sm font-semibold text-zinc-900">
                {cred.label}
              </p>
              <p className="mt-1 text-xs text-zinc-500">{cred.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
