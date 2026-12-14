import type { ProjectItem } from '../data/portfolioData';

interface ProjectVisualProps {
  type: ProjectItem['visualType'];
}

export function ProjectVisual({ type }: ProjectVisualProps) {
  switch (type) {
    case 'coa-migration':
      return (
        <svg viewBox="0 0 400 240" className="w-full h-full" aria-hidden="true">
          <rect width="400" height="240" fill="#F8FAFC" />
          <g stroke="#E4E4E7" strokeWidth="1">
            <line x1="28" y1="54" x2="372" y2="54" />
            <line x1="28" y1="98" x2="372" y2="98" />
            <line x1="28" y1="142" x2="372" y2="142" />
            <line x1="28" y1="186" x2="372" y2="186" />
          </g>
          {/* Left node: Legacy */}
          <rect x="28" y="34" width="110" height="28" rx="4" fill="#FFFFFF" stroke="#D4D4D8" />
          <text x="40" y="52" fill="#52525B" fontSize="10" fontFamily="JetBrains Mono, monospace">
            LEGACY-XLS
          </text>
          <rect x="28" y="78" width="110" height="28" rx="4" fill="#FFFFFF" stroke="#D4D4D8" />
          <text x="40" y="96" fill="#52525B" fontSize="10" fontFamily="JetBrains Mono, monospace">
            MANUAL-STOK
          </text>
          <rect x="28" y="122" width="110" height="28" rx="4" fill="#FFFFFF" stroke="#D4D4D8" />
          <text x="40" y="140" fill="#52525B" fontSize="10" fontFamily="JetBrains Mono, monospace">
            MUTASI-BANK
          </text>
          {/* Connecting paths */}
          <path d="M138 48 C185 48, 185 112, 232 112" fill="none" stroke="#71717A" strokeWidth="1.5" />
          <path d="M138 92 C185 92, 185 112, 232 112" fill="none" stroke="#18181B" strokeWidth="1.5" />
          <path d="M138 136 C185 136, 185 112, 232 112" fill="none" stroke="#71717A" strokeWidth="1.5" />
          {/* Right node: Accurate Core */}
          <rect x="232" y="64" width="140" height="104" rx="6" fill="#18181B" />
          <text x="248" y="90" fill="#A1A1AA" fontSize="9" fontFamily="JetBrains Mono, monospace">
            ACCURATE COA
          </text>
          <text x="248" y="114" fill="#FFFFFF" fontSize="15" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
            142 Akun
          </text>
          <line x1="248" y1="128" x2="356" y2="128" stroke="#3F3F46" />
          <text x="248" y="148" fill="#D4D4D8" fontSize="10" fontFamily="JetBrains Mono, monospace">
            FIFO · 3 Hari Tutup
          </text>
          {/* Footer line */}
          <text x="28" y="214" fill="#71717A" fontSize="10" fontFamily="JetBrains Mono, monospace">
            1102 · 1104 · 2101 · 5100 — SINKRONISASI PERPETUAL
          </text>
        </svg>
      );

    case 'fiscal-reconciliation':
      return (
        <svg viewBox="0 0 400 240" className="w-full h-full" aria-hidden="true">
          <rect width="400" height="240" fill="#F8FAFC" />
          {/* Grid */}
          <g stroke="#E4E4E7" strokeWidth="1" strokeDasharray="3 3">
            <line x1="36" y1="50" x2="364" y2="50" />
            <line x1="36" y1="100" x2="364" y2="100" />
            <line x1="36" y1="150" x2="364" y2="150" />
          </g>
          <line x1="36" y1="190" x2="364" y2="190" stroke="#D4D4D8" strokeWidth="1.2" />
          {/* Waterfall bars */}
          <rect x="52" y="72" width="52" height="118" rx="3" fill="#27272A" />
          <text x="52" y="64" fill="#18181B" fontSize="10" fontFamily="JetBrains Mono, monospace">
            2.84M
          </text>
          <text x="48" y="208" fill="#52525B" fontSize="9" fontFamily="DM Sans, sans-serif">
            Komersial
          </text>

          <rect x="132" y="54" width="52" height="18" rx="3" fill="#71717A" />
          <text x="132" y="46" fill="#52525B" fontSize="10" fontFamily="JetBrains Mono, monospace">
            +98.7jt
          </text>
          <text x="132" y="208" fill="#52525B" fontSize="9" fontFamily="DM Sans, sans-serif">
            Koreksi (+)
          </text>

          <rect x="212" y="54" width="52" height="12" rx="3" fill="#D4D4D8" stroke="#A1A1AA" />
          <text x="212" y="46" fill="#52525B" fontSize="10" fontFamily="JetBrains Mono, monospace">
            -36.4jt
          </text>
          <text x="212" y="208" fill="#52525B" fontSize="9" fontFamily="DM Sans, sans-serif">
            Koreksi (-)
          </text>

          <rect x="292" y="66" width="52" height="124" rx="3" fill="#18181B" />
          <text x="292" y="58" fill="#18181B" fontSize="10" fontWeight="600" fontFamily="JetBrains Mono, monospace">
            2.90M
          </text>
          <text x="294" y="208" fill="#18181B" fontSize="9" fontWeight="600" fontFamily="DM Sans, sans-serif">
            Laba Fiskal
          </text>
        </svg>
      );

    case 'audit-ckpn':
      return (
        <svg viewBox="0 0 400 240" className="w-full h-full" aria-hidden="true">
          <rect width="400" height="240" fill="#F8FAFC" />
          <rect x="28" y="28" width="344" height="184" rx="6" fill="#FFFFFF" stroke="#E4E4E7" />
          <text x="44" y="52" fill="#18181B" fontSize="11" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
            MATRIKS UMUR PIUTANG &amp; ECL (PSAK 71)
          </text>
          <line x1="44" y1="64" x2="356" y2="64" stroke="#E4E4E7" />
          {/* Horizontal bars representing aging buckets */}
          <text x="44" y="88" fill="#52525B" fontSize="10" fontFamily="JetBrains Mono, monospace">
            00–30 H
          </text>
          <rect x="110" y="77" width="210" height="14" rx="2" fill="#E4E4E7" />
          <rect x="110" y="77" width="18" height="14" rx="2" fill="#18181B" />
          <text x="330" y="88" fill="#18181B" fontSize="10" fontFamily="JetBrains Mono, monospace">
            0.45%
          </text>

          <text x="44" y="118" fill="#52525B" fontSize="10" fontFamily="JetBrains Mono, monospace">
            31–60 H
          </text>
          <rect x="110" y="107" width="145" height="14" rx="2" fill="#E4E4E7" />
          <rect x="110" y="107" width="32" height="14" rx="2" fill="#3F3F46" />
          <text x="330" y="118" fill="#18181B" fontSize="10" fontFamily="JetBrains Mono, monospace">
            2.10%
          </text>

          <text x="44" y="148" fill="#52525B" fontSize="10" fontFamily="JetBrains Mono, monospace">
            61–90 H
          </text>
          <rect x="110" y="137" width="96" height="14" rx="2" fill="#E4E4E7" />
          <rect x="110" y="137" width="48" height="14" rx="2" fill="#52525B" />
          <text x="330" y="148" fill="#18181B" fontSize="10" fontFamily="JetBrains Mono, monospace">
            8.50%
          </text>

          <text x="44" y="178" fill="#52525B" fontSize="10" fontFamily="JetBrains Mono, monospace">
            &gt; 90 H
          </text>
          <rect x="110" y="167" width="64" height="14" rx="2" fill="#E4E4E7" />
          <rect x="110" y="167" width="64" height="14" rx="2" fill="#18181B" />
          <text x="324" y="178" fill="#18181B" fontSize="10" fontWeight="600" fontFamily="JetBrains Mono, monospace">
            45.00%
          </text>
        </svg>
      );

    case 'three-statement':
      return (
        <svg viewBox="0 0 400 240" className="w-full h-full" aria-hidden="true">
          <rect width="400" height="240" fill="#F8FAFC" />
          {/* Subtle axis lines */}
          <g stroke="#E4E4E7" strokeWidth="1">
            <line x1="40" y1="50" x2="364" y2="50" />
            <line x1="40" y1="95" x2="364" y2="95" />
            <line x1="40" y1="140" x2="364" y2="140" />
            <line x1="40" y1="185" x2="364" y2="185" />
          </g>
          {/* Revenue bars */}
          <rect x="56" y="128" width="28" height="57" rx="2" fill="#D4D4D8" />
          <rect x="120" y="112" width="28" height="73" rx="2" fill="#D4D4D8" />
          <rect x="184" y="94" width="28" height="91" rx="2" fill="#A1A1AA" />
          <rect x="248" y="76" width="28" height="109" rx="2" fill="#71717A" />
          <rect x="312" y="56" width="28" height="129" rx="2" fill="#27272A" />
          {/* Free cash flow trendline */}
          <polyline
            points="70,152 134,138 198,118 262,96 326,70"
            fill="none"
            stroke="#18181B"
            strokeWidth="2.2"
          />
          <circle cx="70" cy="152" r="3.5" fill="#FFFFFF" stroke="#18181B" strokeWidth="2" />
          <circle cx="134" cy="138" r="3.5" fill="#FFFFFF" stroke="#18181B" strokeWidth="2" />
          <circle cx="198" cy="118" r="3.5" fill="#FFFFFF" stroke="#18181B" strokeWidth="2" />
          <circle cx="262" cy="96" r="3.5" fill="#FFFFFF" stroke="#18181B" strokeWidth="2" />
          <circle cx="326" cy="70" r="4" fill="#18181B" />

          <text x="58" y="206" fill="#71717A" fontSize="9" fontFamily="JetBrains Mono, monospace">
            2025
          </text>
          <text x="122" y="206" fill="#71717A" fontSize="9" fontFamily="JetBrains Mono, monospace">
            2026
          </text>
          <text x="186" y="206" fill="#71717A" fontSize="9" fontFamily="JetBrains Mono, monospace">
            2027
          </text>
          <text x="250" y="206" fill="#71717A" fontSize="9" fontFamily="JetBrains Mono, monospace">
            2028
          </text>
          <text x="314" y="206" fill="#18181B" fontSize="9" fontWeight="600" fontFamily="JetBrains Mono, monospace">
            2029
          </text>
          <text x="40" y="34" fill="#52525B" fontSize="10" fontFamily="JetBrains Mono, monospace">
            PROYEKSI EBIT &amp; ARUS KAS BERSIH (5Y)
          </text>
        </svg>
      );

    case 'ebupot-equalization':
      return (
        <svg viewBox="0 0 400 240" className="w-full h-full" aria-hidden="true">
          <rect width="400" height="240" fill="#F8FAFC" />
          <rect x="28" y="34" width="152" height="172" rx="6" fill="#FFFFFF" stroke="#D4D4D8" />
          <text x="42" y="58" fill="#52525B" fontSize="9" fontFamily="JetBrains Mono, monospace">
            BUKU BESAR BEBAN
          </text>
          <line x1="42" y1="68" x2="166" y2="68" stroke="#E4E4E7" />
          <text x="42" y="92" fill="#18181B" fontSize="10" fontFamily="JetBrains Mono, monospace">
            6101 · 312.5jt
          </text>
          <text x="42" y="122" fill="#18181B" fontSize="10" fontFamily="JetBrains Mono, monospace">
            6204 · 96.0jt
          </text>
          <text x="42" y="152" fill="#18181B" fontSize="10" fontFamily="JetBrains Mono, monospace">
            6302 · 180.0jt
          </text>
          <text x="42" y="182" fill="#71717A" fontSize="10" fontFamily="JetBrains Mono, monospace">
            6901 · 11.4jt
          </text>

          <line x1="180" y1="90" x2="220" y2="90" stroke="#18181B" strokeWidth="1.5" />
          <line x1="180" y1="120" x2="220" y2="120" stroke="#18181B" strokeWidth="1.5" />
          <line x1="180" y1="150" x2="220" y2="150" stroke="#18181B" strokeWidth="1.5" />
          <line x1="180" y1="180" x2="220" y2="180" stroke="#A1A1AA" strokeDasharray="3 3" />

          <rect x="220" y="34" width="152" height="172" rx="6" fill="#18181B" />
          <text x="234" y="58" fill="#A1A1AA" fontSize="9" fontFamily="JetBrains Mono, monospace">
            E-BUPOT UNIFIKASI
          </text>
          <line x1="234" y1="68" x2="358" y2="68" stroke="#3F3F46" />
          <text x="234" y="92" fill="#FFFFFF" fontSize="10" fontFamily="JetBrains Mono, monospace">
            PPh 21 · COCOK
          </text>
          <text x="234" y="122" fill="#FFFFFF" fontSize="10" fontFamily="JetBrains Mono, monospace">
            PPh 23 · COCOK
          </text>
          <text x="234" y="152" fill="#FFFFFF" fontSize="10" fontFamily="JetBrains Mono, monospace">
            PPh 4(2) · COCOK
          </text>
          <text x="234" y="182" fill="#A1A1AA" fontSize="10" fontFamily="JetBrains Mono, monospace">
            NON-OBJ · VALID
          </text>
        </svg>
      );

    case 'multi-branch-bank':
      return (
        <svg viewBox="0 0 400 240" className="w-full h-full" aria-hidden="true">
          <rect width="400" height="240" fill="#F8FAFC" />
          {/* 4 branch nodes converging to central ledger */}
          <rect x="30" y="32" width="118" height="34" rx="4" fill="#FFFFFF" stroke="#D4D4D8" />
          <text x="42" y="53" fill="#18181B" fontSize="10" fontFamily="JetBrains Mono, monospace">
            CBG-01 · SBY PST
          </text>
          <rect x="30" y="78" width="118" height="34" rx="4" fill="#FFFFFF" stroke="#D4D4D8" />
          <text x="42" y="99" fill="#18181B" fontSize="10" fontFamily="JetBrains Mono, monospace">
            CBG-02 · SBY BRT
          </text>
          <rect x="30" y="124" width="118" height="34" rx="4" fill="#FFFFFF" stroke="#D4D4D8" />
          <text x="42" y="145" fill="#18181B" fontSize="10" fontFamily="JetBrains Mono, monospace">
            CBG-03 · SDA
          </text>
          <rect x="30" y="170" width="118" height="34" rx="4" fill="#FFFFFF" stroke="#D4D4D8" />
          <text x="42" y="191" fill="#18181B" fontSize="10" fontFamily="JetBrains Mono, monospace">
            CBG-04 · GRESIK
          </text>

          <path d="M148 49 L218 118" stroke="#71717A" strokeWidth="1.2" />
          <path d="M148 95 L218 118" stroke="#18181B" strokeWidth="1.4" />
          <path d="M148 141 L218 118" stroke="#18181B" strokeWidth="1.4" />
          <path d="M148 187 L218 118" stroke="#71717A" strokeWidth="1.2" />

          <rect x="218" y="68" width="152" height="100" rx="6" fill="#FFFFFF" stroke="#18181B" strokeWidth="1.5" />
          <text x="234" y="94" fill="#71717A" fontSize="9" fontFamily="JetBrains Mono, monospace">
            BUKU BESAR PUSAT
          </text>
          <text x="234" y="120" fill="#18181B" fontSize="16" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
            Rp 1,65 M
          </text>
          <line x1="234" y1="132" x2="354" y2="132" stroke="#E4E4E7" />
          <text x="234" y="150" fill="#52525B" fontSize="10" fontFamily="JetBrains Mono, monospace">
            4/4 REKONSILIASI OK
          </text>
        </svg>
      );
  }
}
