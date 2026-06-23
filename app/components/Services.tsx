const modules = [
  {
    title: "Administrasi Pasien",
    category: "Pendaftaran & PMDK",
    description: "Registrasi pasien rawat jalan, inap, & IGD secara cepat terintegrasi dengan data rekam medis.",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
      </svg>
    ),
  },
  {
    title: "Rekam Medis Elektronik",
    category: "RME (Standard HL7 FHIR)",
    description: "Dokumentasi riwayat medis pasien, resep elektronik, SOAP, KIE secara digital dan paperless.",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
  },
  {
    title: "IGD (Gawat Darurat)",
    category: "Pelayanan Medis",
    description: "Manajemen triase, penanganan cepat gawat darurat, dan alur pasien rujukan internal/eksternal.",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
  },
  {
    title: "Rawat Jalan",
    category: "Pelayanan Medis",
    description: "Poliklinik dokter, antrean pasien online & onsite, serta resep e-prescribing terintegrasi depo.",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
      </svg>
    ),
  },
  {
    title: "Rawat Inap",
    category: "Pelayanan Medis",
    description: "Manajemen bangsal, ketersediaan tempat tidur (bed management), serta rekonsiliasi obat.",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
      </svg>
    ),
  },
  {
    title: "Kasir & Billing",
    category: "Keuangan",
    description: "Penerbitan tagihan pasien (general & jaminan), modul kasir, integrasi e-wallet & EDC.",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ),
  },
  {
    title: "Farmasi & Apotek",
    category: "Logistik Medis",
    description: "Stok obat real-time, racikan obat, sistem FIFO/FEFO, alert ED, dan manajemen e-resep.",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m0-12.728l.707.707m11.314 11.314l.707.707" />
      </svg>
    ),
  },
  {
    title: "Laboratorium (LIS)",
    category: "Penunjang Medis",
    description: "Pencatatan hasil laboratorium klinis, integrasi alat lab, & pencetakan barcode sampel otomatis.",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517" />
        <rect x="4" y="4" width="16" height="16" rx="2" strokeWidth={1.5} />
      </svg>
    ),
  },
  {
    title: "Radiologi & PACS",
    category: "Penunjang Medis",
    description: "Modul radiologi dengan standard DICOM, integrasi viewer PACS untuk dokter spesialis.",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4v1m0 11v5M4 12H3m18 0h-1M6.343 6.343l.707.707m10.606 10.606l.707.707m-12.02 0l.707-.707m10.606-10.606l.707-.707" />
      </svg>
    ),
  },
  {
    title: "Kepegawaian (HR)",
    category: "Manajemen SDM",
    description: "Data kepegawaian dokter, perawat, rekap presensi, serta perhitungan remunerasi & jaspel.",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ),
  },
  {
    title: "Keuangan & Akuntansi",
    category: "Keuangan",
    description: "Buku besar (GL), neraca saldo, arus kas, & laporan laba-rugi faskes secara real-time.",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
  },
  {
    title: "Integrasi Sistem",
    category: "Kepatuhan Regulasi",
    description: "Koneksi BPJS Kesehatan (VClaim, Antrean Online) & bridging SatuSehat Kemenkes HL7 FHIR.",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
      </svg>
    ),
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
