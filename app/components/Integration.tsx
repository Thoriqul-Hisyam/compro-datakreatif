import { Network, HeartPulse, Hospital, CalendarClock, FileSearch, Pill, ReceiptText } from "lucide-react";

const bridges = [
  {
    icon: Network,
    code: "Modul 01",
    title: "PCare (Primary Care)",
    desc: "Dukungan khusus FKTP/Klinik untuk pencatatan dan sinkronisasi pelayanan tingkat pertama.",
  },
  {
    icon: CalendarClock,
    code: "Modul 02",
    title: "Antrean Online Mobile JKN",
    desc: "Sinkronisasi jadwal dokter, booking antrean, dan pembaruan task ID pelayanan secara terpadu.",
  },
  {
    icon: FileSearch,
    code: "Modul 03",
    title: "VClaim (Virtual Claim)",
    desc: "Pengecekan kepesertaan, penerbitan SEP, surat kontrol, hingga pengelolaan rujukan tanpa input ganda.",
  },
  {
    icon: Hospital,
    code: "Modul 04",
    title: "i-Care JKN",
    desc: "Akses informasi riwayat pelayanan pasien dari server BPJS untuk membantu kontinuitas pelayanan dokter.",
  },
  {
    icon: HeartPulse,
    code: "Modul 05",
    title: "RME & SATUSEHAT (HL7 FHIR)",
    desc: "Pertukaran data organisasi, lokasi, nakes, pasien, kunjungan, dan data klinis sesuai use case SATUSEHAT.",
    accent: true,
  },
  {
    icon: Pill,
    code: "Modul 06",
    title: "Apotek Online / Farmasi",
    desc: "Integrasi e-resep, validasi obat program BPJS, dan pencatatan pelayanan farmasi rumah sakit.",
  },
  {
    icon: ReceiptText,
    code: "Modul 07",
    title: "E-Klaim (INA-CBGs) & Verifikasi Internal",
    desc: "Menghubungkan data pelayanan dan penunjang ke proses koding diagnosis serta penyiapan dokumen pendukung klaim agar lebih tertata dan meminimalkan kekurangan berkas.",
    accent: true,
    wide: true,
  },
];

export default function Integration() {
  return (
    <section id="integration" className="py-24 bg-surface relative overflow-hidden">
      {/* Decorative Blob */}
      <div className="absolute top-1/2 -right-24 w-96 h-96 bg-accent/5 rounded-full mix-blend-multiply filter blur-3xl opacity-75"></div>

      <div className="w-full px-6 lg:px-12 xl:px-16 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-accent/10 border border-accent/20 mb-6">
            <span className="text-sm font-bold text-accent tracking-wide uppercase">
              Konektivitas &amp; Interoperabilitas
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-foreground tracking-tight leading-tight mb-6">
            Terhubung ke Ekosistem <span className="text-primary">BPJS Kesehatan</span>{" "}
            &amp; <span className="text-accent">SATUSEHAT</span>
          </h2>
          <p className="text-lg text-foreground/70 leading-relaxed font-normal">
            Integrasi eksternal dikelola secara terstruktur melalui proses onboarding,
            pemantauan pengiriman data, serta penanganan error agar alur pelayanan dan
            administrasi klaim berjalan lancar sesuai standar HL7 FHIR.
          </p>
        </div>

        {/* Summary Strip */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-5 bg-gradient-to-br from-primary to-accent text-white rounded-3xl p-6 sm:p-8 shadow-xl shadow-primary/10 mb-10">
          <div>
            <div className="flex items-baseline gap-2">
              <span className="text-5xl font-extrabold leading-none">7</span>
              <span className="text-sm font-bold uppercase tracking-widest">Jalur Integrasi Utama</span>
            </div>
            <p className="text-sm text-white/85 mt-3 max-w-2xl leading-relaxed">
              Cakupan bridging dan use case diaktifkan sesuai jenis faskes, kontrak layanan,
              dan kesiapan kredensial masing-masing rumah sakit.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <span className="px-3 py-1.5 rounded-lg bg-white text-primary text-xs font-bold">BPJS Kesehatan</span>
            <span className="px-3 py-1.5 rounded-lg bg-white text-primary text-xs font-bold">SATUSEHAT HL7 FHIR</span>
          </div>
        </div>

        {/* 7 Bridging Cards */}
        <div className="grid sm:grid-cols-2 gap-5">
          {bridges.map(({ icon: Icon, code, title, desc, accent, wide }) => (
            <div
              key={code}
              className={`group p-6 rounded-2xl bg-surface-dim border border-border/80 hover:border-primary/40 hover:shadow-lg transition-all duration-300 flex gap-4 ${
                wide ? "sm:col-span-2" : ""
              }`}
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0 group-hover:bg-primary group-hover:text-white transition-all duration-300">
                <Icon className="w-6 h-6" />
              </div>
              <div>
                <span className={`text-[11px] font-bold uppercase tracking-wider ${accent ? "text-accent" : "text-primary"}`}>
                  {code}
                </span>
                <h3 className="font-extrabold text-foreground text-lg mt-0.5 mb-1.5 leading-snug">{title}</h3>
                <p className="text-sm text-foreground/60 leading-relaxed font-light">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
