import { PROFILE } from '../data/portfolioData';

interface FooterProps {
  onOpenCv: () => void;
}

export function Footer({ onOpenCv }: FooterProps) {
  return (
    <footer className="no-print bg-zinc-50">
      <div className="mx-auto max-w-6xl px-6 py-10">
        <div className="flex flex-col justify-between gap-6 border-b border-zinc-200 pb-8 md:flex-row md:items-center">
          <div>
            <p className="font-display text-base font-bold text-zinc-900">
              {PROFILE.name}
            </p>
            <p className="mt-1 text-xs text-zinc-500">
              {PROFILE.degree} · ACCA HDPC 2026 · CAP · Brevet A &amp; B
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs font-medium text-zinc-600">
            <a href="#pengalaman" className="hover:text-zinc-900">
              Pengalaman
            </a>
            <a href="#proyek" className="hover:text-zinc-900">
              Proyek
            </a>
            <a href="#keahlian" className="hover:text-zinc-900">
              Keahlian
            </a>
            <a href="#sertifikasi" className="hover:text-zinc-900">
              Sertifikasi
            </a>
            <button
              type="button"
              onClick={onOpenCv}
              className="font-semibold text-zinc-900 hover:underline hover:underline-offset-4 cursor-pointer"
            >
              Ringkasan CV
            </button>
          </div>
        </div>

        <div className="mt-6 flex flex-col justify-between gap-2 text-xs text-zinc-500 sm:flex-row sm:items-center">
          <p>© {PROFILE.graduationYear} {PROFILE.brandWordmark}. Portofolio Profesional Akuntansi.</p>
          <p>Disajikan tanpa formulir kontak atau permintaan data guna menjaga privasi dan mencegah spam.</p>
        </div>
      </div>
    </footer>
  );
}
