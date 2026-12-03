import { Network, Sliders, MousePointerClick, Server, Layers, ShieldCheck, Route, Headset, CheckCircle2, Database, RefreshCw, CalendarCheck } from "lucide-react";

const commercialModels = [
  { icon: Database, title: "Data 100% Milik RS", desc: "Seluruh database rekam medis dan transaksi operasional adalah hak penuh rumah sakit atau klinik kapan pun." },
  { icon: RefreshCw, title: "Update Regulasi Rutin", desc: "Pembaruan fitur mengikuti regulasi BPJS Kesehatan, Kemenkes SATUSEHAT, dan perbaikan sistem secara berkala." },
  { icon: CalendarCheck, title: "Kemitraan Jangka Panjang hingga 10 Tahun", desc: "Komitmen kerja sama yang stabil hingga 10 tahun, dilengkapi skema penyesuaian harga yang transparan setiap 3 tahun untuk menjaga keberlanjutan bisnis." },
  { icon: ShieldCheck, title: "Tanpa Beban R&D IT", desc: "Faskes tidak perlu merekrut tim programmer besar untuk pemeliharaan core engine dan integrasi nasional." },
];

const differentiators = [
  { icon: Network, title: "1. Integrated Ecosystem", desc: "Seluruh proses dari pendaftaran hingga back office dan direksi berjalan dalam satu sistem terhubung." },
  { icon: Sliders, title: "2. Full Customization", desc: "Formulir, alur pelayanan, workflow persetujuan, tarif, hingga laporan dapat disesuaikan berdasarkan hasil assessment.", accent: true },
  { icon: MousePointerClick, title: "3. User-Oriented", desc: "Antarmuka bersih dan praktis, dirancang agar mudah dipakai dokter, perawat, farmasi, kasir, dan manajemen." },
  { icon: Server, title: "4. Infrastruktur Fleksibel", desc: "Mendukung skema On-Premise, Cloud, maupun Hybrid sesuai kebijakan keamanan dan kapasitas IT rumah sakit." },
  { icon: Layers, title: "5. Implementasi Bertahap", desc: "Mulai dari modul prioritas hari ini dan kembangkan bertahap mengikuti pertumbuhan kapasitas rumah sakit." },
  { icon: ShieldCheck, title: "6. Keamanan & Legalitas", desc: "Terdaftar resmi PSE Kominfo, menerapkan standar ISO 27001, RBAC, audit trail, dan manajemen backup terstruktur." },
  { icon: Route, title: "7. Metode Implementasi Aman", desc: "Pendekatan LISTEN → ASSESS → DESIGN → DELIVER → IMPROVE dengan UAT, pelatihan per profesi, dan hypercare.", accent: true },
  { icon: Headset, title: "8. After-Sales & Customer Success", desc: "Bukan sekadar helpdesk — tim Customer Success memantau adopsi pengguna dan memastikan RS meraih manfaat nyata." },
];

const roiSources = [
  { title: "1. Revenue Protection", desc: "Meminimalkan tindakan medis atau obat yang terlewat dari tagihan kasir." },
  { title: "2. Claim Efficiency", desc: "Membantu kelengkapan dokumen pendukung klaim agar proses verifikasi lebih tertata." },
  { title: "3. Inventory Control", desc: "Visibilitas mutasi obat, stok min/max, dan pencegahan risiko kedaluwarsa." },
  { title: "4. Produktivitas & Kendali Direksi", desc: "Hapus rekap manual berulang dan percepat pengambilan keputusan berbasis data." },
];

export default function About() {
  return (
    <section id="why-choose-us" className="py-24 bg-surface-dim relative overflow-hidden">
      {/* Decorative Blob */}
      <div className="absolute top-1/2 -left-24 w-96 h-96 bg-primary/5 rounded-full mix-blend-multiply filter blur-3xl opacity-70"></div>

      <div className="relative w-full px-6 lg:px-12 xl:px-16 z-10">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-accent/10 border border-accent/20 mb-6">
            <span className="text-sm font-bold tracking-wide text-accent uppercase">
              Keunggulan &amp; Diferensiasi
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold text-foreground mb-6">
            Mengapa Rumah Sakit Memilih <span className="text-primary">SIMRS</span>
            <span className="text-accent">.ID</span>?
          </h2>
          <p className="text-lg text-foreground/70 font-normal">
            “Rumah sakit tidak harus mengubah seluruh cara kerjanya hanya untuk mengikuti
            software. Sistem harus dapat menyesuaikan kebutuhan rumah sakit.”
          </p>
        </div>

        {/* Model Kemitraan Komersial */}
        <div className="rounded-3xl bg-gradient-to-br from-primary-dark to-primary text-white p-8 md:p-10 shadow-xl shadow-primary/10 mb-14 relative overflow-hidden">
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-white via-transparent to-transparent"></div>
          <div className="relative z-10">
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {commercialModels.map(({ icon: Icon, title, desc }) => (
                <div key={title} className="p-6 rounded-2xl bg-white/5 border border-white/15 hover:bg-white/10 transition-colors duration-300">
                  <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h4 className="font-extrabold text-base leading-snug">{title}</h4>
                  <p className="text-sm text-white/75 mt-2 leading-relaxed font-light">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 8 Differentiators */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-14">
          {differentiators.map(({ icon: Icon, title, desc, accent }) => (
            <div
              key={title}
              className={`group bg-surface rounded-2xl p-6 border transition-all duration-300 hover:shadow-lg ${
                accent ? "border-accent/40" : "border-border/80 hover:border-primary/40"
              }`}
            >
              <div
                className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-all duration-300 ${
                  accent
                    ? "bg-accent/10 text-accent"
                    : "bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white"
                }`}
              >
                <Icon className="w-6 h-6" />
              </div>
              <h3 className="font-extrabold text-foreground">{title}</h3>
              <p className="text-sm text-foreground/60 mt-1.5 leading-relaxed font-light">{desc}</p>
            </div>
          ))}
        </div>

        {/* ROI Banner */}
        <div className="rounded-3xl bg-gradient-to-br from-primary to-accent text-white p-8 sm:p-10 shadow-xl shadow-primary/10 relative overflow-hidden">
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-white via-transparent to-transparent"></div>
          <div className="relative z-10 grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 space-y-3">
              <span className="text-xs font-bold uppercase tracking-widest text-white/80">
                Investasi, Bukan Sekadar Biaya IT
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold leading-tight">
                Sumber ROI Nyata Saat Beralih ke SIMRS.ID
              </h3>
              <p className="text-sm text-white/85 leading-relaxed">
                Harga software hanya dihitung sekali. Manfaat efisiensi, pencegahan
                kebocoran billing, dan kendali manajemen dirasakan setiap hari.
              </p>
              <div className="pt-2">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white text-primary hover:text-accent font-extrabold text-sm transition-colors"
                >
                  Konsultasikan Simulasi ROI RS Anda
                </a>
              </div>
            </div>

            <div className="lg:col-span-7 grid sm:grid-cols-2 gap-3.5">
              {roiSources.map((item) => (
                <div key={item.title} className="p-4 rounded-2xl bg-white/10 border border-white/20">
                  <p className="font-extrabold text-sm flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    {item.title}
                  </p>
                  <p className="text-xs text-white/85 mt-1.5 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
