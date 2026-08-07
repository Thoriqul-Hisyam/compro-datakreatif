import {
  FileSearch,
  Receipt,
  History,
  Pill,
  HeartPulse,
  Building2,
  ListOrdered,
  Layers,
  CheckCircle2,
} from "lucide-react";

const modules = [
  {
    icon: Building2,
    title: "PCare (Primary Care)",
    description:
      "Modul khusus FKTP (Puskesmas/Klinik) untuk pencatatan pelayanan tingkat pertama.",
  },
  {
    icon: ListOrdered,
    title: "Antrean Online",
    description:
      "Modul sinkronisasi nomor antrean pendaftaran faskes dengan aplikasi Mobile JKN.",
  },
  {
    icon: FileSearch,
    title: "VClaim (Virtual Claim)",
    description:
      "Modul untuk pengecekan kepesertaan, pembuatan SEP (Surat Eligibilitas Peserta), rujukan, dan kontrol pelayanan.",
  },
  {
    icon: History,
    title: "i-Care JKN",
    description:
      "Modul layanan informasi riwayat pelayanan kesehatan pasien masa lalu dari server BPJS yang diintegrasikan ke rekam medis.",
  },
  {
    icon: HeartPulse,
    title: "ERM / RME",
    description:
      "Modul pertukaran data klinis pasien yang terhubung langsung ke platform Satu Sehat Kemenkes serta sistem rujukan BPJS.",
  },
  {
    icon: Pill,
    title: "Apotek Online / Farmasi",
    description:
      "Modul integrasi resep elektronik, validasi obat program BPJS, dan e-resep dengan sistem farmasi rumah sakit atau apotek jejaring.",
  },
  {
    icon: Receipt,
    title: "E-Klaim (INA-CBGs)",
    description:
      "Modul penghubung SIMRS dengan aplikasi grouper Kemenkes/BPJS untuk proses koding diagnosis dan penagihan biaya rawat inap/jalan.",
  },
];

const certifications = ["BPJS Kesehatan", "SatuSehat Kemenkes"];

export default function Integration() {
  return (
    <section id="integration" className="py-24 bg-surface relative overflow-hidden">
      {/* Decorative Blob */}
      <div className="absolute top-1/2 -right-24 w-96 h-96 bg-accent/5 rounded-full mix-blend-multiply filter blur-3xl opacity-75"></div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-accent/10 border border-accent/20 mb-6">
            <span className="text-sm font-bold text-accent tracking-wide uppercase">
              Konektivitas & Ekosistem
            </span>
          </div>

          <h2 className="text-4xl md:text-5xl font-black text-foreground tracking-tight leading-tight mb-6">
            <span className="text-primary">SIMRS.ID</span> Telah Terintegrasi
            Dengan Berbagai Platform
          </h2>

          <p className="text-lg text-foreground/70 leading-relaxed font-normal">
            Seluruh modul bridging BPJS Kesehatan dan SatuSehat Kemenkes
            berjalan otomatis di latar belakang, memastikan kelancaran layanan
            dan kepatuhan penuh terhadap regulasi kesehatan terbaru di
            Indonesia.
          </p>
        </div>

        {/* Asymmetric Layout: Sticky Summary + Module Timeline */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left - Sticky Summary */}
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28 space-y-6">
              <div className="bg-gradient-to-br from-primary to-accent rounded-3xl p-8 text-white shadow-xl shadow-primary/10 relative overflow-hidden">
                <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-white via-transparent to-transparent"></div>
                <div className="relative z-10">
                  <Layers className="w-9 h-9 mb-4 opacity-90" />
                  <div className="text-5xl font-extrabold leading-none">7</div>
                  <p className="text-sm font-bold uppercase tracking-widest mt-2 opacity-90">
                    Modul Bridging Aktif
                  </p>
                  <p className="text-sm text-white/80 mt-4 leading-relaxed">
                    Terhubung langsung ke server BPJS Kesehatan & SatuSehat
                    Kemenkes, tanpa perlu integrasi manual.
                  </p>
                </div>
              </div>

              <div className="bg-surface-dim border border-border/60 rounded-3xl p-6">
                <p className="text-xs font-bold text-foreground/50 uppercase tracking-widest mb-4">
                  Sertifikasi & Kepatuhan
                </p>
                <ul className="space-y-3">
                  {certifications.map((cert) => (
                    <li
                      key={cert}
                      className="flex items-center gap-2.5 text-sm font-bold text-foreground/70"
                    >
                      <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                      {cert}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Right - Module Timeline */}
          <div className="lg:col-span-8">
            {modules.map(({ icon: Icon, title, description }, index) => (
              <div key={title} className="relative flex gap-6 pb-10 last:pb-0">
                {index !== modules.length - 1 && (
                  <div className="absolute left-7 top-14 bottom-0 w-px bg-border" />
                )}
                <div className="relative z-10 shrink-0 w-14 h-14 rounded-2xl bg-primary/10 text-primary flex items-center justify-center border-4 border-surface shadow-sm">
                  <Icon className="w-6 h-6" />
                </div>
                <div className="pt-1.5">
                  <span className="text-[11px] font-bold text-accent uppercase tracking-widest">
                    Modul {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="text-lg font-extrabold text-foreground mt-1 mb-1.5 leading-snug">
                    {title}
                  </h3>
                  <p className="text-sm text-foreground/60 leading-relaxed font-light">
                    {description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
