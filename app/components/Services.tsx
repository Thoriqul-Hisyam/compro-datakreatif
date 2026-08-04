import {
  ClipboardList,
  Stethoscope,
  BedDouble,
  Baby,
  FlaskConical,
  ScanLine,
  Activity,
  UtensilsCrossed,
  Scissors,
  Wallet,
  Pill,
  TrendingUp,
  Users,
  HandCoins,
  Database,
  FileText,
  Link2,
  Landmark,
} from "lucide-react";

const modules = [
  {
    title: "Pendaftaran & Antrian Pasien",
    category: "Pendaftaran & Antrian",
    description: "Registrasi pasien baru & lama, cetak nomor antrian otomatis, terintegrasi loket & display panggilan.",
    icon: <ClipboardList className="w-7 h-7" strokeWidth={1.75} />,
  },
  {
    title: "Rawat Jalan dan IGD",
    category: "Pelayanan Medis",
    description: "Pelayanan poliklinik rawat jalan & penanganan gawat darurat (IGD) dengan alur triase cepat.",
    icon: <Stethoscope className="w-7 h-7" strokeWidth={1.75} />,
  },
  {
    title: "Rawat Inap",
    category: "Pelayanan Medis",
    description: "Manajemen bangsal, ketersediaan tempat tidur (bed management), serta observasi pasien harian.",
    icon: <BedDouble className="w-7 h-7" strokeWidth={1.75} />,
  },
  {
    title: "Kebidanan (VK)",
    category: "Pelayanan Medis",
    description: "Pencatatan persalinan, pemeriksaan kandungan, & tindakan kebidanan di ruang VK.",
    icon: <Baby className="w-7 h-7" strokeWidth={1.75} />,
  },
  {
    title: "Laboratorium (klinis, PA, Mikro)",
    category: "Penunjang Medis",
    description: "Pemeriksaan laboratorium klinis, Patologi Anatomi (PA), & Mikrobiologi terintegrasi hasil digital.",
    icon: <FlaskConical className="w-7 h-7" strokeWidth={1.75} />,
  },
  {
    title: "Radiologi",
    category: "Penunjang Medis",
    description: "Modul radiologi dengan standard DICOM, integrasi viewer PACS untuk dokter spesialis.",
    icon: <ScanLine className="w-7 h-7" strokeWidth={1.75} />,
  },
  {
    title: "Penunjang (fisioterapi, RR, HD)",
    category: "Penunjang Medis",
    description: "Layanan penunjang fisioterapi, ruang recovery (RR), & hemodialisa (HD) pasien.",
    icon: <Activity className="w-7 h-7" strokeWidth={1.75} />,
  },
  {
    title: "Gizi",
    category: "Penunjang Medis",
    description: "Pengaturan menu & asupan gizi pasien rawat inap sesuai diagnosis dan kebutuhan medis.",
    icon: <UtensilsCrossed className="w-7 h-7" strokeWidth={1.75} />,
  },
  {
    title: "OK",
    category: "Pelayanan Medis",
    description: "Penjadwalan & pencatatan tindakan operasi di kamar bedah (OK) secara terintegrasi.",
    icon: <Scissors className="w-7 h-7" strokeWidth={1.75} />,
  },
  {
    title: "Billing / Kasir",
    category: "Keuangan",
    description: "Penerbitan tagihan pasien (umum & jaminan), modul kasir, integrasi e-wallet & EDC.",
    icon: <Wallet className="w-7 h-7" strokeWidth={1.75} />,
  },
  {
    title: "Farmasi (Gudang & depo)",
    category: "Logistik Medis",
    description: "Stok obat gudang & depo real-time, sistem FIFO/FEFO, alert ED, dan manajemen e-resep.",
    icon: <Pill className="w-7 h-7" strokeWidth={1.75} />,
  },
  {
    title: "Laporan Pendapatan",
    category: "Keuangan",
    description: "Rekapitulasi pendapatan faskes harian, bulanan, hingga per unit pelayanan secara real-time.",
    icon: <TrendingUp className="w-7 h-7" strokeWidth={1.75} />,
  },
  {
    title: "Data Kepegawaian dasar",
    category: "Manajemen SDM",
    description: "Data dasar kepegawaian dokter, perawat, & staf beserta rekap presensi harian.",
    icon: <Users className="w-7 h-7" strokeWidth={1.75} />,
  },
  {
    title: "Jasa dokter & Jasa resep",
    category: "Keuangan",
    description: "Perhitungan otomatis jasa medis dokter & jasa resep apoteker sesuai tarif faskes.",
    icon: <HandCoins className="w-7 h-7" strokeWidth={1.75} />,
  },
  {
    title: "Master Data",
    category: "Sistem & Konfigurasi",
    description: "Pengelolaan data master tarif, dokter, ruangan, obat, & referensi sistem lainnya.",
    icon: <Database className="w-7 h-7" strokeWidth={1.75} />,
  },
  {
    title: "Rekam Medik",
    category: "RME (Standard HL7 FHIR)",
    description: "Dokumentasi rekam medis pasien secara digital, terstruktur, dan mudah ditelusuri.",
    icon: <FileText className="w-7 h-7" strokeWidth={1.75} />,
  },
  {
    title: "Bridging BPJS",
    category: "Kepatuhan Regulasi",
    description: "Bridging otomatis ke VClaim & Antrean Online BPJS Kesehatan untuk klaim & rujukan.",
    icon: <Link2 className="w-7 h-7" strokeWidth={1.75} />,
  },
  {
    title: "Bridging Kemenkes",
    category: "Kepatuhan Regulasi",
    description: "Bridging data ke SatuSehat Kemenkes dengan standard HL7 FHIR untuk pelaporan nasional.",
    icon: <Landmark className="w-7 h-7" strokeWidth={1.75} />,
  },
];

export default function Services() {
  return (
    <section id="features" className="py-24 bg-surface-dim relative">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
            <span className="text-sm font-bold text-primary tracking-wide uppercase">Modul SIMRS.ID</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold text-foreground mb-6">
            Puluhan Modul Guna Membantu Rumah Sakit & Klinik
          </h2>
          <p className="text-lg text-foreground/70 font-normal">
            Sistem informasi yang lengkap untuk memudahkan seluruh operasional, pelayanan pasien, hingga manajemen keuangan faskes Anda.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {modules.map((module, index) => (
            <div
              key={index}
              className="group relative bg-surface border border-border/80 rounded-2xl p-6 hover:border-primary/50 hover:shadow-xl hover:shadow-primary/5 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Icon */}
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10 text-primary mb-4 group-hover:bg-primary group-hover:text-white transition-all duration-300 shadow-sm">
                  {module.icon}
                </div>

                {/* Category */}
                <div className="text-[10px] font-bold text-accent uppercase tracking-wider mb-2">
                  {module.category}
                </div>

                {/* Title */}
                <h3 className="text-base font-extrabold text-foreground mb-2 leading-snug">
                  {module.title}
                </h3>

                {/* Description */}
                <p className="text-xs text-foreground/60 leading-relaxed font-light">
                  {module.description}
                </p>
              </div>

              {/* Action indicator */}
              <div className="mt-4 flex items-center text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="text-[11px] font-bold">Selengkapnya</span>
                <svg
                  className="ml-1 w-3 h-3 group-hover:translate-x-1 transition-transform"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2.5}
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  />
                </svg>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
