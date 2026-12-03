"use client";

import { useState } from "react";
import { FileText, Scale, Shield } from "lucide-react";

const regulatoryCards = [
  {
    icon: FileText,
    title: "Mandatori RME & Interoperabilitas",
    description:
      "Mendukung penyelenggaraan Rekam Medis Elektronik sesuai Permenkes No. 24 Tahun 2022 serta kesiapan integrasi SATUSEHAT (HL7 FHIR) dan alur klaim INA-CBG.",
  },
  {
    icon: Scale,
    title: "Tata Kelola & Pelindungan Data",
    description:
      "Selaras dengan ketentuan terbaru Permenkes No. 6 Tahun 2026 tentang Rumah Sakit, UU 17/2023, serta prinsip UU PDP 27/2022 (RBAC, audit trail, backup, dan keamanan akses).",
  },
];

const coreValues = [
  { title: "MUDAH", desc: "Dipahami semua profesi", accent: false },
  { title: "PRAKTIS", desc: "Tanpa input berulang", accent: false },
  { title: "EFISIEN", desc: "Kendali biaya & waktu", accent: false },
  { title: "LENGKAP", desc: "Klinis hingga Direksi", accent: true },
];

const roles = [
  {
    key: "owner",
    label: "Owner & Yayasan",
    title: "Owner, Yayasan & Grup Rumah Sakit",
    tagline:
      "“Kendalikan operasional, jaga pendapatan, dan bangun pertumbuhan rumah sakit.”",
    points: [
      "Menghubungkan pelayanan klinis langsung dengan pengelolaan pendapatan dan biaya per unit.",
      "Back office terintegrasi (keuangan, aset, SDM, pengadaan) serta konsolidasi multi-cabang.",
      "Pilihan 4 model kerja sama (OTC, KSO Source Code, KSO Sewa, Fee for Service) sesuai strategi investasi.",
    ],
  },
  {
    key: "direktur",
    label: "Direktur & Manajemen",
    title: "Direktur & Kepala Unit Manajemen",
    tagline:
      "“Direktur memimpin dengan data, bukan hanya menunggu laporan akhir bulan.”",
    points: [
      "Executive Dashboard memantau kunjungan, pendapatan, BOR, ALOS, TOI, BTO, dan status klaim secara cepat.",
      "Menghapus pekerjaan rekapitulasi manual lintas unit sehingga kepala instalasi lebih fokus pada mutu layanan.",
      "Mendukung kesiapan akreditasi, RME Permenkes 24/2022, dan tata kelola rumah sakit terbaru.",
    ],
  },
  {
    key: "medis",
    label: "Dokter & Perawat",
    title: "Dokter, Perawat & Tenaga Kesehatan",
    tagline:
      "“Lebih sedikit urusan administratif, lebih banyak waktu untuk pasien.”",
    points: [
      "Riwayat pasien, hasil lab, radiologi, dan asuhan keperawatan terhubung dalam satu tampilan RME.",
      "Input diagnosis, tindakan, e-resep, dan catatan perkembangan lebih cepat tanpa pengulangan.",
      "Alur antarmuka user-oriented yang mudah dipelajari oleh seluruh profesi klinis.",
    ],
  },
  {
    key: "it",
    label: "Tim IT Rumah Sakit",
    title: "Kepala & Tim IT Rumah Sakit",
    tagline:
      "“Teknologi yang baik siap digunakan hari ini dan siap berkembang esok hari.”",
    points: [
      "Fleksibilitas infrastruktur On-Premise, Cloud, atau Hybrid dengan dokumentasi arsitektur dan API yang jelas.",
      "Dilengkapi RBAC, audit trail, manajemen backup, serta opsi KSO Source Code bagi tim IT yang ingin mandiri.",
      "Didukung jalur eskalasi support berlapis (L1 Helpdesk hingga L3 Engineering).",
    ],
  },
];

export default function AboutUs() {
  const [activeRole, setActiveRole] = useState(roles[0].key);
  const role = roles.find((r) => r.key === activeRole) ?? roles[0];

  return (
    <section id="about" className="py-24 bg-background relative overflow-hidden">
      {/* Decorative Blob */}
      <div className="absolute top-1/3 -right-24 w-96 h-96 bg-accent/5 rounded-full mix-blend-multiply filter blur-3xl opacity-70"></div>

      <div className="relative w-full px-6 lg:px-12 xl:px-16 z-10 space-y-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Left Column - Content */}
          <div className="space-y-8">
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-primary/10 border border-primary/20">
              <span className="text-sm font-bold tracking-wide text-primary uppercase">
                Tentang Kami
              </span>
            </div>

            <h2 className="text-4xl md:text-5xl font-extrabold text-foreground tracking-tight leading-tight">
              Bukan Sekadar Digitalisasi, tetapi{" "}
              <span className="text-primary">Transformasi Cara Kerja</span>{" "}
              <span className="text-accent">Rumah Sakit</span>
            </h2>

            <p className="text-lg text-foreground/70 leading-relaxed font-normal">
              Dikembangkan sejak tahun 2014, <strong>SIMRS.ID</strong> dirancang
              sebagai infrastruktur digital rumah sakit dalam satu ekosistem.
              Masalah terbesar rumah sakit modern bukan kekurangan data,
              melainkan bagaimana menghubungkan data dari pendaftaran, pelayanan
              medis, penunjang, farmasi, hingga kasir menjadi informasi
              manajemen yang akurat.
            </p>

            {/* Regulatory Cards */}
            <div className="grid sm:grid-cols-2 gap-4">
              {regulatoryCards.map(({ icon: Icon, title, description }) => (
                <div
                  key={title}
                  className="p-6 rounded-2xl bg-surface-dim border border-border/60 hover:border-primary/40 hover:shadow-lg transition-all duration-300"
                >
                  <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-3">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-extrabold text-foreground text-base">{title}</h3>
                  <p className="text-sm text-foreground/60 mt-1.5 leading-relaxed font-light">
                    {description}
                  </p>
                </div>
              ))}
            </div>

            {/* Core Values */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {coreValues.map((v) => (
                <div
                  key={v.title}
                  className="p-3.5 rounded-xl bg-surface border border-border/70 text-center"
                >
                  <p
                    className={`font-extrabold text-sm ${v.accent ? "text-accent" : "text-primary"}`}
                  >
                    {v.title}
                  </p>
                  <p className="text-[11px] text-foreground/60 mt-0.5">{v.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column - Stakeholder Switcher */}
          <div className="bg-surface-dim border border-border/60 rounded-3xl p-6 sm:p-8 shadow-sm">
            <div className="flex items-center justify-between flex-wrap gap-2 mb-5">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-primary">
                  Solusi Sesuai Peran Anda
                </span>
                <h3 className="text-xl font-extrabold text-foreground mt-1">
                  Satu Ekosistem, Manfaat Nyata di Setiap Level
                </h3>
              </div>
              <span className="px-3 py-1 rounded-full bg-primary text-white text-xs font-bold">
                Sejak 2014
              </span>
            </div>

            {/* Role Tabs */}
            <div className="flex flex-wrap gap-2 mb-6" role="tablist">
              {roles.map((r) => {
                const isActive = r.key === activeRole;
                return (
                  <button
                    key={r.key}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveRole(r.key)}
                    className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all duration-300 border ${
                      isActive
                        ? "bg-primary text-white border-primary"
                        : "bg-surface text-foreground/70 border-border hover:bg-surface-dim"
                    }`}
                  >
                    {r.label}
                  </button>
                );
              })}
            </div>

            {/* Role Content */}
            <div className="rounded-2xl bg-surface border border-border/70 p-5 sm:p-6 space-y-4">
              <div>
                <h4 className="font-extrabold text-foreground text-base sm:text-lg">
                  {role.title}
                </h4>
                <p className="text-xs sm:text-sm font-semibold text-accent mt-1">
                  {role.tagline}
                </p>
              </div>
              <ul className="space-y-2.5 text-sm text-foreground/70 font-light">
                {role.points.map((p) => (
                  <li key={p} className="flex items-start gap-2.5">
                    <Shield className="w-4 h-4 text-primary mt-1 shrink-0" />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </div>

            <p className="mt-5 text-xs sm:text-sm italic text-foreground/60 border-l-4 border-accent pl-3.5">
              “Teknologi yang baik bukan teknologi yang paling rumit, tetapi teknologi
              yang membuat pekerjaan rumah sakit menjadi lebih mudah.”
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
