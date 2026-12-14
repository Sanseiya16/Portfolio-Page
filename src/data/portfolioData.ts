export type ProjectCategory = 'Semua' | 'Pelaporan & Audit' | 'Perpajakan' | 'Sistem Accurate';

export type SkillCategory =
  | 'Semua'
  | 'Akuntansi & Pelaporan'
  | 'Perpajakan'
  | 'Audit & Asurans'
  | 'Sistem & Perangkat';

export interface ProfileSummary {
  name: string;
  brandWordmark: string;
  headline: string;
  kicker: string;
  bio: string;
  location: string;
  university: string;
  degree: string;
  graduationYear: string;
  portraitSrc: string;
  portraitAlt: string;
  keyCredentials: {
    label: string;
    detail: string;
  }[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  location: string;
  period: string;
  type: string;
  summary: string;
  responsibilities: string[];
  deliverables: string[];
  tools: string[];
  impactMetric: string;
}

export interface ProjectSampleRow {
  code: string;
  accountOrItem: string;
  beforeOrCommercial: string;
  afterOrFiscal: string;
  varianceOrNote: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, 'Semua'>;
  year: string;
  clientContext: string;
  summary: string;
  challenge: string;
  methodology: string[];
  standards: string[];
  metrics: {
    label: string;
    value: string;
  }[];
  visualType: 'coa-migration' | 'fiscal-reconciliation' | 'audit-ckpn' | 'three-statement' | 'ebupot-equalization' | 'multi-branch-bank';
  sampleTableTitle: string;
  sampleColumns: [string, string, string, string, string];
  sampleRows: ProjectSampleRow[];
}

export interface SkillGroup {
  id: string;
  category: Exclude<SkillCategory, 'Semua'>;
  credentialRef: string;
  description: string;
  skills: {
    name: string;
    context: string;
    proficiency: string;
  }[];
}

export interface CertificationItem {
  id: string;
  code: string;
  title: string;
  issuer: string;
  year: string;
  focus: string;
  competencies: string[];
}

export const PROFILE: ProfileSummary = {
  name: 'Raka Pratama, S.Ak.',
  brandWordmark: 'Raka Pratama',
  kicker: 'Sarjana Akuntansi Universitas Airlangga · Audit, Perpajakan & Sistem Keuangan',
  headline: 'Presisi Pelaporan Keuangan & Kepatuhan Fiskal Terstruktur.',
  bio: 'Lulusan S1 Akuntansi Fakultas Ekonomi dan Bisnis Universitas Airlangga dengan kompetensi teruji di bidang pelaporan standar internasional (ACCA HDPC 2026), otomasi pembukuan berbasis Accurate (CAP), serta kepatuhan perpajakan korporasi (Brevet A & B). Berfokus pada penyusunan laporan keuangan yang akurat, kertas kerja audit yang tertib, dan efisiensi sistem akuntansi.',
  location: 'Surabaya, Jawa Timur',
  university: 'Universitas Airlangga (UNAIR)',
  degree: 'S1 Akuntansi — Fakultas Ekonomi dan Bisnis',
  graduationYear: '2026',
  portraitSrc: '/assets/aistudio/photo_2026-11-20_17-30-35_bcaeae6a.jpg',
  portraitAlt: 'Foto profil profesional lulusan S1 Akuntansi Universitas Airlangga mengenakan jas almamater biru UNAIR',
  keyCredentials: [
    {
      label: 'S1 Akuntansi',
      detail: 'Universitas Airlangga',
    },
    {
      label: 'ACCA HDPC 2026',
      detail: 'Standar Pelaporan & Tata Kelola',
    },
    {
      label: 'CAP Certified',
      detail: 'Certified Accurate Professional',
    },
    {
      label: 'Brevet A & B',
      detail: 'Perpajakan OP & Badan',
    },
  ],
};

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'exp-tax-intern',
    role: 'Tax & Accounting Intern',
    organization: 'Kantor Konsultan Pajak & Jasa Akuntansi Mitra Artha',
    location: 'Surabaya',
    period: 'Jan 2026 — Jun 2026',
    type: 'Magang Profesional',
    summary:
      'Menangani penyusunan laporan keuangan komersial, rekonsiliasi fiskal akhir tahun, serta kepatuhan pelaporan pajak bulanan untuk portofolio klien sektor perdagangan dan jasa.',
    responsibilities: [
      'Menyusun kertas kerja rekonsiliasi fiskal (koreksi positif & negatif) guna menghitung PPh Badan terutang sesuai UU HPP.',
      'Melakukan ekualisasi omzet laporan laba rugi terhadap pelaporan SPT Masa PPN dan e-Faktur bulanan bagi 12 entitas klien.',
      'Menyiapkan bukti potong PPh Pasal 21, 23, dan 4(2) melalui e-Bupot Unifikasi serta memverifikasi ketepatan tarif pemotongan.',
      'Membantu penyusunan laporan keuangan bulanan berbasis SAK Entitas Privat dari bukti transaksi hingga neraca saldo penutup.',
    ],
    deliverables: [
      '12 Paket Kertas Kerja Rekonsiliasi Fiskal',
      'Laporan Ekualisasi PPN & Omzet Triwulanan',
      'Jadwal Penyusutan Aset Tetap Komersial vs Fiskal',
    ],
    tools: ['e-Faktur', 'e-Bupot Unifikasi', 'Accurate Online', 'Microsoft Excel'],
    impactMetric: '100% ketepatan waktu pelaporan SPT Masa pada 6 siklus bulanan tanpa denda keterlambatan.',
  },
  {
    id: 'exp-accurate-specialist',
    role: 'Junior Accounting System Specialist',
    organization: 'Proyek Implementasi Sistem Pembukuan SME (Freelance)',
    location: 'Surabaya & Sidoarjo',
    period: 'Jul 2025 — Des 2025',
    type: 'Proyek Implementasi',
    summary:
      'Memimpin transisi pembukuan manual berbasis spreadsheet menuju sistem akuntansi terintegrasi menggunakan Accurate Online berbekal sertifikasi Certified Accurate Professional (CAP).',
    responsibilities: [
      'Merancang ulang struktur Chart of Accounts (COA) agar selaras dengan pelaporan manajemen dan pemetaan pajak.',
      'Melakukan migrasi saldo awal neraca, daftar piutang-utang per faktur, serta stok gudang menggunakan metode penilaian FIFO.',
      'Mengonfigurasi alur transaksi pembelian, penjualan, dan rekonsiliasi mutasi rekening koran bank secara otomatis.',
      'Melatih tim keuangan internal klien terkait prosedur tutup buku bulanan dan penelusuran selisih persediaan.',
    ],
    deliverables: [
      'Blueprints COA 140+ Akun Terstruktur',
      'SOP Pembukuan & Tutup Buku Bulanan',
      'Templat Impor Saldo Awal & Persediaan',
    ],
    tools: ['Accurate Online', 'Accurate Desktop', 'Excel Power Query'],
    impactMetric: 'Memangkas waktu tutup buku bulanan klien dari rata-rata 10 hari kerja menjadi 3 hari kerja.',
  },
  {
    id: 'exp-audit-intern',
    role: 'Audit & Assurance Intern',
    organization: 'Kantor Akuntan Publik Regional Jawa Timur',
    location: 'Surabaya',
    period: 'Jan 2025 — Mei 2025',
    type: 'Magang Audit',
    summary:
      'Mendukung tim perikatan audit laporan keuangan tahunan dalam pengujian substantif akun aset lancar, liabilitas, dan pendokumentasian kertas kerja pemeriksaan (working papers).',
    responsibilities: [
      'Melaksanakan cash opname, rekonsiliasi bank akhir tahun, dan pengujian pisah batas (cut-off) transaksi kas masuk/keluar.',
      'Mengirimkan dan merekapitulasi surat konfirmasi eksternal piutang usaha serta melakukan uji alternatif pada saldo yang tidak terkonfirmasi.',
      'Melakukan vouching sampel transaksi beban operasional dan penambahan aset tetap terhadap faktur pajak serta bukti transfer.',
      'Menyusun lead schedule dan supporting schedule yang terindeks rapi sesuai standar pemeriksaan akuntan publik.',
    ],
    deliverables: [
      'Lead & Supporting Schedules (Kas, Piutang, Beban)',
      'Ringkasan Temuan Vouching & Cut-off',
      'Rekapitulasi Konfirmasi Piutang Usaha',
    ],
    tools: ['Audit Working Papers (Excel)', 'ATLAS Reference', 'PSAK'],
    impactMetric: 'Menyelesaikan 45+ sampel pengujian substantif per siklus dengan dokumentasi bebas revisi mayor.',
  },
  {
    id: 'exp-lab-assistant',
    role: 'Asisten Laboratorium Akuntansi & Perpajakan',
    organization: 'Fakultas Ekonomi dan Bisnis, Universitas Airlangga',
    location: 'Kampus B UNAIR, Surabaya',
    period: 'Agu 2024 — Des 2024',
    type: 'Asistensi Akademik',
    summary:
      'Mendampingi dosen pengampu dalam membimbing mahasiswa sarjana pada praktikum siklus akuntansi berbasis perangkat lunak dan simulasi pelaporan pajak elektronik.',
    responsibilities: [
      'Memfasilitasi sesi praktikum mingguan penggunaan Accurate untuk pencatatan transaksi perusahaan dagang dan manufaktur.',
      'Membimbing peserta dalam perhitungan PPh Pasal 21 metode TER serta pengisian simulasi SPT Masa dan SPT Tahunan.',
      'Menyusun studi kasus rekonsiliasi bank dan penyesuaian akhir periode sebagai bahan evaluasi laboratorium.',
    ],
    deliverables: [
      'Modul Latihan Kasus Siklus Manufaktur',
      'Lembar Kerja Simulasi PPh 21 TER',
      'Rubrik Penilaian Praktikum Accurate',
    ],
    tools: ['Accurate Desktop', 'Simulasi e-SPT & Coretax', 'Microsoft Excel'],
    impactMetric: 'Membimbing 80+ mahasiswa dalam dua kelas praktikum dengan tingkat kelulusan evaluasi 96%.',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'proj-coa-accurate',
    title: 'Implementasi ERP & Migrasi COA Accurate Online',
    category: 'Sistem Accurate',
    year: '2026',
    clientContext: 'Entitas Distribusi Ritel Multi-Gudang · Surabaya',
    summary:
      'Restrukturisasi 142 akun buku besar, standardisasi modul persediaan FIFO, dan otomatisasi pencatatan HPP serta jurnal penutup bulanan.',
    challenge:
      'Entitas sebelumnya mencatat transaksi penjualan dan stok gudang pada lembar Excel terpisah sehingga nilai HPP sering terlambat dihitung dan saldo piutang tidak sinkron dengan rekening koran.',
    methodology: [
      'Audit daftar akun eksisting dan pemetaan ulang ke dalam 5 klasifikasi utama berstandar SAK.',
      'Pembersihan master data pemasok, pelanggan, dan 620 SKU barang sebelum proses impor saldo awal.',
      'Pengaturan preferensi akun perantara penerimaan barang (goods in transit) dan rekonsiliasi bank mingguan.',
      'Pembuatan laporan laba rugi per segmen cabang secara otomatis setiap akhir bulan.',
    ],
    standards: ['CAP Framework', 'PSAK 14 (Persediaan)', 'SAK Entitas Privat'],
    metrics: [
      { label: 'Siklus Tutup Buku', value: '10 → 3 Hari' },
      { label: 'Akun COA Terstruktur', value: '142 Akun' },
      { label: 'Akurasi Rekonsiliasi Stok', value: '99,4%' },
    ],
    visualType: 'coa-migration',
    sampleTableTitle: 'Cuplikan Pemetaan Chart of Accounts & Saldo Awal Migrasi',
    sampleColumns: ['Kode', 'Nama Akun', 'Saldo Lama', 'Penyesuaian', 'Saldo Migrasi'],
    sampleRows: [
      {
        code: '1102-01',
        accountOrItem: 'Bank Operasional Utama (IDR)',
        beforeOrCommercial: 'Rp 482.500.000',
        afterOrFiscal: '+Rp 12.400.000',
        varianceOrNote: 'Rp 494.900.000',
      },
      {
        code: '1104-02',
        accountOrItem: 'Persediaan Barang Dagang (FIFO)',
        beforeOrCommercial: 'Rp 1.240.000.000',
        afterOrFiscal: '-Rp 18.750.000',
        varianceOrNote: 'Rp 1.221.250.000',
      },
      {
        code: '2101-01',
        accountOrItem: 'Utang Usaha Pemasok Lokal',
        beforeOrCommercial: 'Rp 315.800.000',
        afterOrFiscal: 'Rp 0',
        varianceOrNote: 'Rp 315.800.000',
      },
      {
        code: '5100-01',
        accountOrItem: 'Beban Pokok Penjualan Terintegrasi',
        beforeOrCommercial: 'Manual Bulanan',
        afterOrFiscal: 'Otomatis Perpetual',
        varianceOrNote: 'Real-time COGS',
      },
    ],
  },
  {
    id: 'proj-fiscal-reconciliation',
    title: 'Kertas Kerja Rekonsiliasi Fiskal & PPh Badan',
    category: 'Perpajakan',
    year: '2026',
    clientContext: 'Perusahaan Jasa Logistik & Pergudangan · Jawa Timur',
    summary:
      'Penyusunan kertas kerja rekonsiliasi laba komersial ke laba fiskal, pemisahan beda tetap dan beda waktu, serta perhitungan angsuran PPh Pasal 25.',
    challenge:
      'Adanya perbedaan pengakuan penyusutan aset kendaraan, biaya natura/kenikmatan, serta beban representasi yang belum diklasifikasikan secara disiplin sebelum pelaporan SPT Tahunan Badan.',
    methodology: [
      'Menelaah rincian buku besar beban operasional untuk mengidentifikasi objek koreksi fiskal positif dan negatif sesuai UU HPP & PMK terkait.',
      'Menghitung ulang daftar penyusutan aset tetap berdasarkan kelompok masa manfaat fiskal (Kelompok 1–4 & Bangunan).',
      'Melakukan uji ekualisasi antara peredaran bruto komersial dengan Dasar Pengenaan Pajak (DPP) SPT Masa PPN Jan–Des.',
      'Menghitung kredit pajak PPh Pasal 22/23 dan menyusun proyeksi angsuran PPh Pasal 25 tahun berjalan.',
    ],
    standards: ['Brevet A & B', 'UU HPP', 'PMK 66/2023 (Natura)', 'PSAK 46'],
    metrics: [
      { label: 'Pos Koreksi Terverifikasi', value: '28 Akun' },
      { label: 'Selisih Ekualisasi PPN', value: '0,00%' },
      { label: 'Efisiensi Risiko Sanksi', value: 'Nihil Koreksi' },
    ],
    visualType: 'fiscal-reconciliation',
    sampleTableTitle: 'Ringkasan Kertas Kerja Rekonsiliasi Fiskal (SPT 1771)',
    sampleColumns: ['Ref', 'Uraian Pos Fiskal', 'Komersial', 'Koreksi Fiskal', 'Fiskal'],
    sampleRows: [
      {
        code: 'LAB-01',
        accountOrItem: 'Laba Sebelum Pajak Komersial',
        beforeOrCommercial: 'Rp 2.840.000.000',
        afterOrFiscal: '—',
        varianceOrNote: 'Rp 2.840.000.000',
      },
      {
        code: 'KF-POS1',
        accountOrItem: 'Beban Representasi Tanpa Daftar Nominatif',
        beforeOrCommercial: 'Rp 84.500.000',
        afterOrFiscal: '+Rp 84.500.000',
        varianceOrNote: 'Beda Tetap (+)',
      },
      {
        code: 'KF-POS2',
        accountOrItem: 'Sanksi Administrasi Perpajakan',
        beforeOrCommercial: 'Rp 14.200.000',
        afterOrFiscal: '+Rp 14.200.000',
        varianceOrNote: 'Beda Tetap (+)',
      },
      {
        code: 'KF-NEG1',
        accountOrItem: 'Selisih Penyusutan Fiskal (Saldo Menurun)',
        beforeOrCommercial: 'Rp 195.000.000',
        afterOrFiscal: '-Rp 36.400.000',
        varianceOrNote: 'Beda Waktu (-)',
      },
    ],
  },
  {
    id: 'proj-audit-ckpn',
    title: 'Kertas Kerja Audit Siklus Pendapatan & CKPN (PSAK 71)',
    category: 'Pelaporan & Audit',
    year: '2025',
    clientContext: 'Simulasi & Asistensi Audit Perusahaan Manufaktur',
    summary:
      'Evaluasi kewajaran saldo piutang usaha melalui analisis umur piutang, pengujian konfirmasi positif, dan pemodelan Cadangan Kerugian Penurunan Nilai (ECL).',
    challenge:
      'Klien belum menerapkan matriks tingkat kerugian historis (historical loss rate) sesuai PSAK 71 / IFRS 9 sehingga estimasi penyisihan piutang masih bersifat statis.',
    methodology: [
      'Menarik data mutasi penjualan kredit dan pelunasan 24 bulan terakhir untuk menyusun matriks migrasi piutang (roll-rate matrix).',
      'Mengelompokkan saldo piutang per akhir periode ke dalam bucket umur (Lancar, 1–30, 31–60, 61–90, >90 hari).',
      'Melakukan pengujian pisah batas (sales cut-off) 5 hari sebelum dan sesudah tanggal neraca berdasarkan surat jalan.',
      'Menghitung selisih kecukupan CKPN dan menyusun usulan jurnal penyesuaian audit (Proposed Audit Adjustment).',
    ],
    standards: ['ACCA HDPC', 'PSAK 71 / IFRS 9', 'SA 505 (Konfirmasi)', 'SA 330'],
    metrics: [
      { label: 'Cakupan Sampel Konfirmasi', value: '78% Nilai' },
      { label: 'Bucket Aging Dianalisis', value: '5 Kategori' },
      { label: 'Standar Acuan', value: 'IFRS 9 / PSAK 71' },
    ],
    visualType: 'audit-ckpn',
    sampleTableTitle: 'Matriks Perhitungan Expected Credit Loss (ECL) Piutang Usaha',
    sampleColumns: ['Bucket', 'Umur Piutang', 'Saldo Bruto', 'Loss Rate', 'Nilai CKPN'],
    sampleRows: [
      {
        code: 'B-01',
        accountOrItem: 'Belum Jatuh Tempo (Current)',
        beforeOrCommercial: 'Rp 1.850.000.000',
        afterOrFiscal: '0,45%',
        varianceOrNote: 'Rp 8.325.000',
      },
      {
        code: 'B-02',
        accountOrItem: 'Lewat Tempo 1 — 30 Hari',
        beforeOrCommercial: 'Rp 420.000.000',
        afterOrFiscal: '2,10%',
        varianceOrNote: 'Rp 8.820.000',
      },
      {
        code: 'B-03',
        accountOrItem: 'Lewat Tempo 31 — 60 Hari',
        beforeOrCommercial: 'Rp 165.000.000',
        afterOrFiscal: '8,50%',
        varianceOrNote: 'Rp 14.025.000',
      },
      {
        code: 'B-04',
        accountOrItem: 'Lewat Tempo > 90 Hari',
        beforeOrCommercial: 'Rp 74.000.000',
        afterOrFiscal: '45,00%',
        varianceOrNote: 'Rp 33.300.000',
      },
    ],
  },
  {
    id: 'proj-three-statement',
    title: 'Model Proyeksi Keuangan 3-Statement & Analisis Rasio',
    category: 'Pelaporan & Audit',
    year: '2026',
    clientContext: 'Studi Kasus Valuasi & Penganggaran Modal Korporasi',
    summary:
      'Pembangunan model keuangan terintegrasi 5 tahun (Laba Rugi, Posisi Keuangan, Arus Kas) lengkap dengan skenario sensitivitas modal kerja dan likuiditas.',
    challenge:
      'Manajemen membutuhkan simulasi dampak ekspansi kapasitas gudang terhadap arus kas bebas (free cash flow) dan rasio cakupan utang (DSCR) sebelum mengajukan fasilitas pembiayaan.',
    methodology: [
      'Menghubungkan asumsi pertumbuhan pendapatan, struktur HPP variabel/tetap, dan jadwal belanja modal (CapEx) ke dalam satu model dinamis.',
      'Menghitung perputaran piutang (DSO), persediaan (DIO), dan utang (DPO) untuk proyeksi kebutuhan modal kerja bersih.',
      'Menguji keseimbangan neraca secara otomatis pada tiga skenario: Konservatif, Dasar (Base), dan Ekspansif.',
      'Menyajikan ringkasan rasio profitabilitas (ROE, EBITDA Margin) dan solvabilitas (DER, Interest Coverage).',
    ],
    standards: ['ACCA HDPC', 'PSAK 2 (Arus Kas)', 'IFRS Financial Analysis'],
    metrics: [
      { label: 'Horizon Proyeksi', value: '5 Tahun' },
      { label: 'Skenario Sensitivitas', value: '3 Kasus' },
      { label: 'Check Neraca Seimbang', value: '0,00 Selisih' },
    ],
    visualType: 'three-statement',
    sampleTableTitle: 'Ringkasan Proyeksi Rasio Keuangan Utama (Base Case)',
    sampleColumns: ['Kode', 'Indikator Kinerja', 'Aktual 2025', 'Proyeksi 2026', 'Arah Tren'],
    sampleRows: [
      {
        code: 'KPI-01',
        accountOrItem: 'Margin Laba Operasi (EBIT)',
        beforeOrCommercial: '14,2%',
        afterOrFiscal: '16,8%',
        varianceOrNote: '+260 bps',
      },
      {
        code: 'KPI-02',
        accountOrItem: 'Rasio Lancar (Current Ratio)',
        beforeOrCommercial: '1,64x',
        afterOrFiscal: '1,89x',
        varianceOrNote: 'Likuiditas Sehat',
      },
      {
        code: 'KPI-03',
        accountOrItem: 'Debt-to-Equity Ratio (DER)',
        beforeOrCommercial: '0,92x',
        afterOrFiscal: '0,78x',
        varianceOrNote: 'Deleveraging',
      },
      {
        code: 'KPI-04',
        accountOrItem: 'Siklus Konversi Kas (CCC)',
        beforeOrCommercial: '48 Hari',
        afterOrFiscal: '39 Hari',
        varianceOrNote: '-9 Hari Efisien',
      },
    ],
  },
  {
    id: 'proj-ebupot-equalization',
    title: 'Otomatisasi Ekualisasi PPh 21/23 & e-Bupot Unifikasi',
    category: 'Perpajakan',
    year: '2025',
    clientContext: 'Perusahaan Jasa Konstruksi & Konsultansi',
    summary:
      'Templat kontrol internal berbasis Excel Power Query untuk mencocokkan objek pajak pemotongan pada buku besar beban terhadap daftar bukti potong bulanan.',
    challenge:
      'Sering terjadi ketidaksesuaian antara total beban jasa pihak ketiga di buku besar akuntansi dengan nilai DPP bukti potong PPh 23/4(2) saat pemeriksaan atau imbauan SP2DK.',
    methodology: [
      'Mengelompokkan akun beban yang berpotensi menjadi objek pemotongan PPh Pasal 21, 23, dan Pasal 4 ayat (2).',
      'Membangun kueri otomatis untuk membandingkan ekspor rincian jurnal beban dengan daftar bukti potong e-Bupot Unifikasi.',
      'Menandai transaksi yang belum dipotong atau salah kode objek pajak sebelum batas waktu setor tanggal 10 bulan berikutnya.',
    ],
    standards: ['Brevet A & B', 'PER-24/PJ/2021', 'PP 58/2023 (TER PPh 21)'],
    metrics: [
      { label: 'Waktu Pengecekan Bulanan', value: '4 Jam → 25 Mnt' },
      { label: 'Cakupan Objek Pajak', value: 'PPh 21 / 23 / 4(2)' },
      { label: 'Kesiapan Klarifikasi SP2DK', value: '100% Terarsip' },
    ],
    visualType: 'ebupot-equalization',
    sampleTableTitle: 'Log Ekualisasi Objek Pajak Buku Besar vs e-Bupot Unifikasi',
    sampleColumns: ['Pasal', 'Objek Beban Buku Besar', 'Nilai Buku Besar', 'Terlapor e-Bupot', 'Status'],
    sampleRows: [
      {
        code: 'PPh 21',
        accountOrItem: 'Gaji, Tunjangan & Jasa Ahli OP',
        beforeOrCommercial: 'Rp 312.500.000',
        afterOrFiscal: 'Rp 312.500.000',
        varianceOrNote: 'Cocok (0)',
      },
      {
        code: 'PPh 23',
        accountOrItem: 'Jasa Pemeliharaan & Sewa Alat',
        beforeOrCommercial: 'Rp 96.000.000',
        afterOrFiscal: 'Rp 96.000.000',
        varianceOrNote: 'Cocok (0)',
      },
      {
        code: 'PPh 4(2)',
        accountOrItem: 'Sewa Gudang & Jasa Konstruksi',
        beforeOrCommercial: 'Rp 180.000.000',
        afterOrFiscal: 'Rp 180.000.000',
        varianceOrNote: 'Cocok (0)',
      },
      {
        code: 'NON-OBJ',
        accountOrItem: 'Reimbursement Resmi (At Cost)',
        beforeOrCommercial: 'Rp 11.400.000',
        afterOrFiscal: 'Dikecualikan',
        varianceOrNote: 'Lampiran Lengkap',
      },
    ],
  },
  {
    id: 'proj-multibranch-bank',
    title: 'Standardisasi Pembukuan Multi-Cabang & Rekonsiliasi Bank',
    category: 'Sistem Accurate',
    year: '2025',
    clientContext: 'Jaringan Klinik & Layanan Kesehatan (4 Cabang)',
    summary:
      'Penyatuan pencatatan kas kecil, piutang penjamin, dan rekonsiliasi mutasi bank harian dari 4 cabang operasional ke dalam satu buku besar konsolidasi Accurate.',
    challenge:
      'Setiap cabang mengirimkan rekap kas harian dengan format berbeda sehingga tim akuntansi pusat kesulitan melacak selisih transfer masuk antar bank dan biaya administrasi EDC.',
    methodology: [
      'Mengaktifkan fitur Multi-Cabang (Department/Branch) di Accurate untuk memisahkan laporan laba rugi tiap lokasi.',
      'Menerapkan prosedur pencocokan otomatis file mutasi bank (.csv) terhadap penerimaan pelunasan piutang pasien dan mitra.',
      'Menstandarkan pengisian kas kecil sistem imprest (dana tetap) dengan batas persetujuan berjenjang.',
    ],
    standards: ['CAP Framework', 'COSO Internal Control', 'PSAK 1'],
    metrics: [
      { label: 'Cabang Terkonsolidasi', value: '4 Lokasi' },
      { label: 'Selisih Kas Tak Teridentifikasi', value: 'Turun 95%' },
      { label: 'Frekuensi Rekonsiliasi', value: 'Mingguan' },
    ],
    visualType: 'multi-branch-bank',
    sampleTableTitle: 'Ringkasan Konsolidasi Arus Kas & Laba Operasi Per Cabang',
    sampleColumns: ['Cabang', 'Wilayah Operasional', 'Pendapatan Bersih', 'Rekonsiliasi Bank', 'Status'],
    sampleRows: [
      {
        code: 'CBG-01',
        accountOrItem: 'Surabaya Pusat (Flagship)',
        beforeOrCommercial: 'Rp 645.200.000',
        afterOrFiscal: '100% Cocok',
        varianceOrNote: 'Terkonsolidasi',
      },
      {
        code: 'CBG-02',
        accountOrItem: 'Surabaya Barat',
        beforeOrCommercial: 'Rp 418.900.000',
        afterOrFiscal: '100% Cocok',
        varianceOrNote: 'Terkonsolidasi',
      },
      {
        code: 'CBG-03',
        accountOrItem: 'Sidoarjo Kota',
        beforeOrCommercial: 'Rp 312.400.000',
        afterOrFiscal: '100% Cocok',
        varianceOrNote: 'Terkonsolidasi',
      },
      {
        code: 'CBG-04',
        accountOrItem: 'Gresik',
        beforeOrCommercial: 'Rp 274.100.000',
        afterOrFiscal: '100% Cocok',
        varianceOrNote: 'Terkonsolidasi',
      },
    ],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'skill-accounting',
    category: 'Akuntansi & Pelaporan',
    credentialRef: 'S1 Akuntansi UNAIR · ACCA HDPC 2026',
    description:
      'Penguasaan siklus akuntansi menyeluruh serta penerapan standar pelaporan keuangan nasional dan internasional secara akurat.',
    skills: [
      {
        name: 'Penyusunan Laporan Keuangan (PSAK & IFRS)',
        context: 'Laba rugi, posisi keuangan, arus kas, perubahan ekuitas & CALK',
        proficiency: 'Mahir',
      },
      {
        name: 'Penerapan Standar Kunci (PSAK 71, 72, 73)',
        context: 'Instrumen keuangan & CKPN, pengakuan pendapatan, dan sewa pembiayaan',
        proficiency: 'Mahir',
      },
      {
        name: 'Akuntansi Biaya & Penilaian Persediaan',
        context: 'Metode FIFO/Average, kalkulasi HPP manufaktur, dan analisis varians',
        proficiency: 'Mahir',
      },
      {
        name: 'Analisis Rasio & Pemodelan Keuangan 3-Statement',
        context: 'Evaluasi likuiditas, profitabilitas, solvabilitas, dan proyeksi arus kas',
        proficiency: 'Mahir',
      },
    ],
  },
  {
    id: 'skill-tax',
    category: 'Perpajakan',
    credentialRef: 'Brevet Pajak A & B · UU HPP',
    description:
      'Kepatuhan perpajakan orang pribadi dan badan, mulai dari perhitungan pemotongan bulanan hingga rekonsiliasi fiskal tahunan.',
    skills: [
      {
        name: 'PPh Badan & Rekonsiliasi Fiskal (SPT 1771)',
        context: 'Pemisahan beda tetap & beda waktu, penyusutan fiskal, dan PPh Pasal 25/29',
        proficiency: 'Mahir',
      },
      {
        name: 'PPh Pemotongan & Pemungutan (21 TER, 22, 23, 4(2))',
        context: 'Perhitungan tarif efektif rata-rata, jasa pihak ketiga, dan sewa final',
        proficiency: 'Mahir',
      },
      {
        name: 'PPN, Faktur Pajak & Ekualisasi Omzet',
        context: 'Rekonsiliasi Pajak Masukan-Keluaran dan penelusuran selisih DPP',
        proficiency: 'Mahir',
      },
      {
        name: 'Pelaporan e-Faktur, e-Bupot Unifikasi & Coretax',
        context: 'Administrasi pelaporan SPT Masa dan persiapan dokumentasi SP2DK',
        proficiency: 'Terampil',
      },
    ],
  },
  {
    id: 'skill-audit',
    category: 'Audit & Asurans',
    credentialRef: 'ACCA HDPC 2026 · Pengalaman KAP',
    description:
      'Pelaksanaan prosedur pemeriksaan laporan keuangan, evaluasi pengendalian internal, dan pendokumentasian bukti audit yang sistematis.',
    skills: [
      {
        name: 'Penyusunan Kertas Kerja Audit (Working Papers)',
        context: 'Lead schedule, supporting schedule, dan cross-referencing indeks audit',
        proficiency: 'Mahir',
      },
      {
        name: 'Pengujian Substantif & Uji Pisah Batas (Cut-Off)',
        context: 'Vouching transaksi, cash opname, konfirmasi bank, dan konfirmasi piutang',
        proficiency: 'Mahir',
      },
      {
        name: 'Evaluasi Pengendalian Internal (COSO)',
        context: 'Pemetaan risiko salah saji material dan pemisahan fungsi (segregation of duties)',
        proficiency: 'Terampil',
      },
      {
        name: 'Audit Sampling & Analisis Materialitas',
        context: 'Penentuan ambang batas materialitas keseluruhan dan pelaksanaan uji petik',
        proficiency: 'Terampil',
      },
    ],
  },
  {
    id: 'skill-systems',
    category: 'Sistem & Perangkat',
    credentialRef: 'Certified Accurate Professional (CAP)',
    description:
      'Otomatisasi alur kerja pembukuan digital, pengolahan data transaksi bervolume besar, dan implementasi sistem informasi akuntansi.',
    skills: [
      {
        name: 'Accurate Online & Accurate Desktop',
        context: 'Setup COA, modul persediaan multi-gudang, manufaktur, dan tutup buku',
        proficiency: 'Tersertifikasi (CAP)',
      },
      {
        name: 'Microsoft Excel (Power Query, Pivot, XLOOKUP)',
        context: 'Otomatisasi rekonsiliasi bank, ekualisasi pajak, dan dasbor keuangan',
        proficiency: 'Mahir',
      },
      {
        name: 'Aplikasi Perpajakan DJP (Coretax, e-Faktur, e-Bupot)',
        context: 'Impor faktur massa, pembuatan bukti potong, dan penyusunan SPT elektronik',
        proficiency: 'Terampil',
      },
      {
        name: 'Google Workspace & Visualisasi Data Keuangan',
        context: 'Kolaborasi kertas kerja audit dan penyajian ringkasan manajemen',
        proficiency: 'Mahir',
      },
    ],
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'cert-unair',
    code: 'S1 Akuntansi',
    title: 'Sarjana Akuntansi — Universitas Airlangga',
    issuer: 'Fakultas Ekonomi dan Bisnis, Universitas Airlangga (UNAIR)',
    year: 'Lulusan 2026',
    focus: 'Akuntansi Keuangan, Pengauditan, dan Sistem Informasi Akuntansi',
    competencies: [
      'Menyelesaikan kurikulum akuntansi terakreditasi unggul dengan fokus pada pelaporan keuangan korporasi dan tata kelola.',
      'Aktif sebagai Asisten Laboratorium Akuntansi dan Perpajakan FEB UNAIR.',
    ],
  },
  {
    id: 'cert-acca',
    code: 'ACCA HDPC 2026',
    title: 'ACCA Higher Diploma / Professional Certification',
    issuer: 'Association of Chartered Certified Accountants (ACCA)',
    year: '2026',
    focus: 'Pelaporan Keuangan Internasional (IFRS), Audit & Asurans, Manajemen Kinerja',
    competencies: [
      'Penguasaan prinsip penyusunan laporan keuangan konsolidasian berstandar global dan etika profesi akuntan.',
      'Analisis pengendalian risiko audit, tata kelola perusahaan, dan pengambilan keputusan manajerial berbasis data keuangan.',
    ],
  },
  {
    id: 'cert-cap',
    code: 'CAP',
    title: 'Certified Accurate Professional',
    issuer: 'CPSSoft / Accurate Indonesia',
    year: '2025',
    focus: 'Implementasi & Pengelolaan Sistem Akuntansi Accurate',
    competencies: [
      'Teruji secara resmi dalam perancangan database perusahaan, migrasi saldo awal, dan pemetaan akun transaksi.',
      'Mampu mengelola siklus pembelian, penjualan, aset tetap, persediaan multi-gudang, serta proses tutup buku akhir bulan.',
    ],
  },
  {
    id: 'cert-brevet',
    code: 'Brevet A & B',
    title: 'Sertifikasi Perpajakan Terapan Brevet A & B',
    issuer: 'Lembaga Pendidikan Perpajakan Terakreditasi',
    year: '2025',
    focus: 'Perpajakan Orang Pribadi, Badan, PPN, dan KUP',
    competencies: [
      'Kompeten dalam perhitungan PPh Pasal 21/26, PPh Pasal 22, 23, 4(2), PPN, dan penyusunan SPT Tahunan PPh Badan.',
      'Menguasai prosedur rekonsiliasi fiskal komersial-ke-pajak serta kepatuhan administrasi e-Faktur dan e-Bupot.',
    ],
  },
];
