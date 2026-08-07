import { Check, ArrowRight, Sparkles } from "lucide-react";

const tiers = [
  {
    name: "LITE",
    features: [
      "18 Modul utama pelayanan dasar",
      "Future custom",
      "KSO non source code (bulanan/tahunan)",
      "Support Online 7x24 Jam (Tiket)",
    ],
    ctaLabel: "Konsultasi Harga",
    highlighted: false,
  },
  {
    name: "Professional",
    tagline: "Paling Ideal",
    features: [
      "24 Modul pelayanan",
      "Minor custom",
      "OTC, KSO sourcecode (bulanan/tahunan), KSO Non sourcecode",
      "Support online 7x24 Jam (Tiket/WA)",
    ],
    ctaLabel: "Pilih Paket",
    highlighted: true,
  },
  {
    name: "Enterprise",
    features: [
      "24 Modul pelayanan + Keuangan + Kepegawaian + Aset",
      "Major custom",
      "OTC, KSO sourcecode, KSO Non sourcecode",
      "Support online 7x24 Jam (Tiket/WA)",
      "EOS (Implementor)",
    ],
    ctaLabel: "Konsultasi Harga",
    highlighted: false,
  },
  {
    name: "Exclusive",
    features: [
      "24 Modul pelayanan + Keuangan + Kepegawaian + Aset",
      "Major custom",
      "OTC, KSO sourcecode (bulanan/tahunan)",
      "Support online 7x24 Jam (Tiket/WA)",
      "EOS (Implementor + Programer)",
    ],
    ctaLabel: "Konsultasi Harga",
    highlighted: false,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 bg-surface-dim relative overflow-hidden">
      {/* Decorative Blob */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-primary/5 rounded-full mix-blend-multiply filter blur-3xl opacity-70"></div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8 z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
            <span className="text-sm font-bold tracking-wide text-primary uppercase">
              Investasi Terbaik
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold text-foreground mb-6">
            Pilihan Paket <span className="text-primary">SIMRS</span>
            <span className="text-accent">.ID</span>
          </h2>
          <p className="text-lg text-foreground/70 font-normal">
            Pilih paket yang paling sesuai dengan skala dan kebutuhan
            fasilitas kesehatan Anda.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {tiers.map((tier) => (
            <div
              key={tier.name}
              className={
                tier.highlighted
                  ? "relative flex flex-col gap-6 p-8 rounded-3xl bg-gradient-to-br from-primary to-accent text-white shadow-2xl shadow-primary/20 lg:-translate-y-3"
                  : "relative flex flex-col gap-6 p-8 rounded-3xl bg-surface border border-border/60 hover:border-primary/40 hover:shadow-lg transition-all duration-300"
              }
            >
              {tier.tagline && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white text-primary text-[11px] font-extrabold shadow-lg whitespace-nowrap">
                  <Sparkles className="w-3.5 h-3.5" />
                  {tier.tagline}
                </span>
              )}

              <h3
                className={
                  tier.highlighted
                    ? "text-2xl font-extrabold"
                    : "text-2xl font-extrabold text-foreground"
                }
              >
                {tier.name}
              </h3>

              <ul className="space-y-3 flex-1">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5">
                    <Check
                      className={
                        tier.highlighted
                          ? "w-4 h-4 mt-0.5 shrink-0 text-white"
                          : "w-4 h-4 mt-0.5 shrink-0 text-primary"
                      }
                    />
                    <span
                      className={
                        tier.highlighted
                          ? "text-sm text-white/90 leading-relaxed"
                          : "text-sm text-foreground/70 leading-relaxed"
                      }
                    >
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                className={
                  tier.highlighted
                    ? "inline-flex items-center justify-center gap-2 px-6 py-3 bg-white text-primary hover:text-accent font-extrabold rounded-full shadow-lg transition-all duration-300 hover:scale-105"
                    : "inline-flex items-center justify-center gap-2 px-6 py-3 bg-primary/10 text-primary hover:bg-primary hover:text-white font-extrabold rounded-full transition-all duration-300"
                }
              >
                {tier.ctaLabel}
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          ))}
        </div>

        {/* KSO Highlight */}
        <div className="mt-16 bg-surface border border-border/60 rounded-3xl p-8 md:p-12 shadow-sm relative overflow-hidden">
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4 text-center lg:text-left">
              <h3 className="text-2xl md:text-3xl font-extrabold text-foreground">
                Mau Lebih Mudah? Gunakan Metode KSO
              </h3>
              <p className="text-foreground/70 font-normal max-w-2xl text-sm md:text-base leading-relaxed">
                Model Kerja Sama Operasional (KSO). Kami berinvestasi pada
                biaya implementasi, pelatihan, dan lisensi. Rumah Sakit cukup
                membayar berdasarkan jumlah pasien (pay-per-use) atau biaya
                tetap per bulan. Tidak ada beban investasi awal yang besar!
              </p>
            </div>
            <div className="lg:col-span-4 flex justify-center lg:justify-end">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-8 py-4 bg-primary hover:bg-primary-dark text-white font-extrabold rounded-full shadow-lg shadow-primary/25 transition-all duration-300 hover:scale-105"
              >
                Tanya Detail KSO
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
