import { CERTIFICATIONS } from '../data/portfolioData';

export function CertificationsSection() {
  return (
    <section id="sertifikasi" className="border-b border-zinc-200 bg-white">
      <div className="mx-auto max-w-6xl px-6 py-16 lg:py-20">
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-wide text-zinc-500">
            04. Kualifikasi Akademik &amp; Profesi
          </p>
          <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl">
            Pendidikan &amp; Sertifikasi Resmi
          </h2>
          <p className="mt-2 text-sm text-zinc-600">
            Landasan formal di bidang akuntansi korporasi, pelaporan standar internasional, perangkat lunak pembukuan, dan perpajakan nasional.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {CERTIFICATIONS.map((cert) => (
            <article
              key={cert.id}
              className="flex flex-col justify-between rounded-2xl border border-zinc-200 bg-zinc-50/50 p-6 sm:p-7"
            >
              <div>
                <div className="flex items-center justify-between gap-4 border-b border-zinc-200 pb-4">
                  <span className="font-mono text-sm font-semibold text-zinc-900">
                    {cert.code}
                  </span>
                  <span className="font-mono text-xs text-zinc-500 tabular-nums">
                    {cert.year}
                  </span>
                </div>

                <h3 className="mt-4 font-display text-lg font-bold text-zinc-900">
                  {cert.title}
                </h3>
                <p className="mt-1 text-xs font-medium text-zinc-500">
                  {cert.issuer}
                </p>

                <p className="mt-3 text-xs text-zinc-700">
                  Fokus: <span className="font-medium text-zinc-900">{cert.focus}</span>
                </p>

                <ul className="mt-4 space-y-2 border-t border-zinc-200 pt-4 text-sm leading-relaxed text-zinc-600">
                  {cert.competencies.map((comp, idx) => (
                    <li key={idx}>— {comp}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
