"use client";

import { useCallback, useState } from "react";
import { Check, ArrowRight, Table2 } from "lucide-react";
import PackageMatrixModal from "./PackageMatrixModal";
import type { SeriesKey } from "./matrixData";

type Tier = {
  name: string;
  price: string;
  target: string;
  positioning: string;
  features: string[];
  exclusive?: boolean;
};

const clinicTiers: Tier[] = [
  {
    name: "STARTER",
    price: "Rp 150 rb – 499 rb",
    target: "Praktik mandiri / dokter praktik",
    positioning: "Digitalisasi pelayanan dasar",
    features: [
      "Pendaftaran, antrean, RME dasar & resep elektronik",
      "Kasir / billing & tindakan medis dasar",
      "Stok obat dasar & laporan pendapatan dasar",
    ],
  },
  {
    name: "ESSENTIAL",
    price: "Rp 600 rb – 3,49 jt",
    target: "Klinik pratama",
    positioning: "Pelayanan klinik terintegrasi",
    features: [
      "SOAP elektronik, multi-poli & laporan farmasi",
      "Integrasi SATUSEHAT & jasa dokter otomatis",
      "Laboratorium, pembelian obat & laporan pendapatan",
    ],
  },
  {
    name: "GROWTH",
    price: "Rp 3,5 jt – 7,99 jt",
    target: "Klinik rawat inap",
    positioning: "Pelayanan dan operasional klinik",
    features: [
      "Rawat inap, kamar & tempat tidur, billing rawat inap",
      "Web booking, pembelian obat & laboratorium",
      "Integrasi SATUSEHAT & dashboard manajemen",
    ],
  },
  {
    name: "PRIME",
    price: "Rp 8 jt – 15 jt",
    target: "Klinik utama / RS pratama",
    positioning: "Paket klinik paling lengkap",
    exclusive: true,
    features: [
      "Radiologi, klaim BPJS lengkap & pengelolaan aset",
      "Multi-cabang, dashboard pelayanan & pengelolaan SDM",
      "AI Voice-to-Text SOAP & AI Analytics",
    ],
  },
];

const hospitalTiers: Tier[] = [
  {
    name: "LITE",
    price: "Rp 10 – 17,5 juta",
    target: "RS pratama / RS tipe D kecil",
    positioning: "SIMRS inti untuk operasional RS",
    features: [
      "Pelayanan inti: rawat jalan, rawat inap, IGD & RME",
      "Farmasi, billing & jasa dokter otomatis",
      "BPJS VClaim, Antrean Online & SATUSEHAT",
    ],
  },
  {
    name: "PROFESSIONAL",
    price: "Rp 17,5 – 27,5 juta",
    target: "RS tipe D / C",
    positioning: "SIMRS lengkap dan back office",
    features: [
      "Pelayanan lengkap termasuk OK, ICU & VK",
      "Back office: gudang, jadwal kerja & pemeliharaan",
      "Dashboard direksi, laporan RL & indikator mutu",
    ],
  },
  {
    name: "ENTERPRISE",
    price: "Rp 28 – 40 juta",
    target: "RS tipe C besar / B",
    positioning: "Integrasi, manajemen, dashboard, dan AI",
    features: [
      "Akuntansi GL, anggaran, aset & SDM",
      "Monitoring SDM & aset, KPI / EIS",
      "AI Voice-to-Text SOAP, AI Text-to-Voice & CRM WhatsApp",
    ],
  },
  {
    name: "EXCLUSIVE",
    price: "Mulai Rp 40 juta",
    target: "RS tipe B besar / A",
    positioning: "Solusi komprehensif dan custom enterprise",
    exclusive: true,
    features: [
      "Seluruh modul utama, multi-gedung & custom workflow",
      "AI Claim, AI Analytics & Business Intelligence",
      "Bridging laboratorium, PACS & asuransi",
    ],
  },
];

const seriesTabs: { key: SeriesKey; label: string }[] = [
  { key: "clinic", label: "Clinic Series" },
  { key: "hospital", label: "Hospital Series" },
];

export default function Pricing() {
  const [series, setSeries] = useState<SeriesKey>("clinic");
  const [matrixOpen, setMatrixOpen] = useState(false);
  const closeMatrix = useCallback(() => setMatrixOpen(false), []);

  const tiers = series === "clinic" ? clinicTiers : hospitalTiers;

  return (
    <section id="pricing" className="py-24 bg-surface relative overflow-hidden">
      {/* Decorative Blob */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-primary/5 rounded-full mix-blend-multiply filter blur-3xl opacity-70"></div>

      <div className="relative w-full px-6 lg:px-12 xl:px-16 z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
            <span className="text-sm font-bold tracking-wide text-primary uppercase">
              Katalog Paket &amp; Harga
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold text-foreground mb-6">
            Empat Paket <span className="text-primary">SIMRS</span>
            <span className="text-accent">.ID</span> untuk{" "}
            {series === "clinic" ? "Klinik" : "Rumah Sakit"}
          </h2>
          <p className="text-lg text-foreground/70 font-normal">
            Paket disusun bertingkat agar Anda dapat memilih solusi sesuai skala operasional,
            kompleksitas pelayanan, kebutuhan integrasi, dan tingkat pengelolaan manajemen.
          </p>
        </div>

        {/* Series Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {seriesTabs.map((t) => {
            const isActive = t.key === series;
            return (
              <button
                key={t.key}
                type="button"
                onClick={() => setSeries(t.key)}
                className={`px-5 py-3 rounded-xl text-sm font-bold transition-all duration-300 border ${
                  isActive
                    ? "bg-primary text-white border-primary shadow-md shadow-primary/20"
                    : "bg-surface text-foreground/70 border-border hover:bg-surface-dim"
                }`}
              >
                {t.label}
              </button>
            );
          })}
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {tiers.map((tier) => {
            const dark = !!tier.exclusive;
            const cardClass = dark
              ? "relative flex flex-col justify-between gap-6 p-7 rounded-3xl bg-foreground text-surface shadow-lg"
              : "relative flex flex-col justify-between gap-6 p-7 rounded-3xl bg-surface-dim border border-border/60 hover:border-primary/40 hover:shadow-lg transition-all duration-300";
            const muted = dark ? "text-surface/70" : "text-foreground/60";

            return (
              <div key={`${series}-${tier.name}`} className={cardClass}>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <span
                      className={`inline-block px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                        dark ? "bg-accent/20 text-accent" : "bg-primary/10 text-primary"
                      }`}
                    >
                      {tier.target}
                    </span>
                    <h3 className="text-xl font-extrabold">{tier.name}</h3>
                    <p className={`text-xs leading-relaxed ${muted}`}>{tier.positioning}</p>
                    {/* Harga disembunyikan sementara
                    <div className={`text-2xl font-extrabold ${dark ? "text-accent" : "text-primary"}`}>
                      {tier.price}{" "}
                      <span className={`text-xs font-semibold ${muted}`}>/bln*</span>
                    </div>
                    */}
                  </div>

                  <ul
                    className={`space-y-2 pt-3 border-t text-xs ${
                      dark ? "border-white/15 text-surface/80" : "border-border/60 text-foreground/70"
                    }`}
                  >
                    {tier.features.map((f) => (
                      <li key={f} className="flex items-start gap-2">
                        <Check className={`w-3.5 h-3.5 mt-0.5 shrink-0 ${dark ? "text-accent" : "text-emerald-600"}`} />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href="#contact"
                  className={`inline-flex items-center justify-center gap-2 w-full px-6 py-3 rounded-xl font-extrabold text-sm transition-all duration-300 ${
                    dark
                      ? "bg-accent text-white hover:opacity-90"
                      : "bg-primary/10 text-primary hover:bg-primary hover:text-white"
                  }`}
                >
                  Konsultasi Paket {tier.name.charAt(0) + tier.name.slice(1).toLowerCase()}
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            );
          })}
        </div>

        <p className="text-center text-[11px] text-foreground/50 mt-8 max-w-4xl mx-auto leading-relaxed">
          *Harga indikatif per bulan untuk skema KSO non-source code / sewa, bukan quotation final. Belum
          termasuk PPN, implementasi, EOS, server/cloud, perangkat, integrasi pihak ketiga, kuota atau
          biaya pemakaian AI, serta pekerjaan custom khusus kecuali dinyatakan lain dalam penawaran.
        </p>

        {/* Matrix Button */}
        <div className="flex justify-center mt-10">
          <button
            type="button"
            onClick={() => setMatrixOpen(true)}
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-primary hover:bg-primary-dark text-white font-extrabold text-sm shadow-lg shadow-primary/20 transition-all duration-300 hover:-translate-y-0.5"
          >
            <Table2 className="w-4 h-4" />
            Lihat Matrix Fitur
          </button>
        </div>
      </div>

      <PackageMatrixModal
        open={matrixOpen}
        onClose={closeMatrix}
        series={series}
        onSeriesChange={setSeries}
      />
    </section>
  );
}
