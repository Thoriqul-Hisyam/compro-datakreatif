import { Smartphone, Monitor, MessageCircle, Video, Microscope, ShieldCheck, FileCheck, Notebook, LineChart, Mic } from "lucide-react";

const digitalAddOns = [
  {
    icon: Smartphone,
    title: "Web Booking & Mobile App",
    desc: "Reservasi jadwal dokter mandiri & akses informasi layanan.",
  },
  {
    icon: Monitor,
    title: "Kiosk / APM & Digital Signage",
    desc: "Pendaftaran mandiri & layar antrean modern untuk kurangi beban loket.",
  },
  {
    icon: MessageCircle,
    title: "WhatsApp CRM",
    desc: "Pengingat jadwal kontrol, edukasi, dan komunikasi pasien otomatis.",
  },
  {
    icon: Video,
    title: "Telemedicine & Home Care",
    desc: "Perluas kanal konsultasi jarak jauh dan layanan perawatan di rumah.",
  },
  {
    icon: Microscope,
    title: "Integrasi LIS & RIS/PACS",
    desc: "Koneksi alat laboratorium & citra radiologi langsung ke RME.",
  },
  {
    icon: ShieldCheck,
    title: "RFID/NFC & EOS On-Site",
    desc: "Identifikasi otomatis serta dukungan Engineer On-Site di lokasi RS.",
  },
];

const aiAddOns = [
  {
    icon: Mic,
    title: "AI SOAP",
    desc: "Membantu menyusun catatan SOAP dari dikte suara dengan tinjauan dan pengesahan tenaga kesehatan.",
  },
  {
    icon: FileCheck,
    title: "AI Claim Assistant",
    desc: "Membantu memeriksa kelengkapan dokumen, ketidaksesuaian data, dan daftar cek internal sebelum pengajuan klaim.",
  },
  {
    icon: Notebook,
    title: "AI Clinical Documentation Assistant",
    desc: "Membantu merapikan ringkasan dokumentasi & mendeteksi isian belum lengkap (tetap ditinjau & disahkan tenaga kesehatan).",
  },
  {
    icon: LineChart,
    title: "AI Management Analytics & Pharmacy",
    desc: "Analisis tren kunjungan, pola biaya, identifikasi stok bergerak lambat, serta prediksi kebutuhan pengadaan obat.",
  },
];

export default function AddOns() {
  return (
    <section id="addons" className="py-24 bg-surface relative">
      <div className="w-full px-6 lg:px-12 xl:px-16">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-accent/10 border border-accent/20 mb-6">
            <span className="text-sm font-bold text-accent tracking-wide uppercase">
              Add-On Digital &amp; Solusi Era AI
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold text-foreground mb-6">
            Hadir di Setiap Titik Perjalanan Pasien, Menuju AI-Assisted Hospital
          </h2>
          <p className="text-lg text-foreground/70 font-normal">
            AI bukan untuk menggantikan dokter, perawat, atau manajemen — melainkan
            asisten profesional yang mempercepat verifikasi, analisis, dan produktivitas
            dengan validasi manusia.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Digital Patient Experience */}
          <div className="bg-surface-dim border border-border/80 rounded-3xl p-6 sm:p-8">
            <span className="text-xs font-extrabold uppercase tracking-wider text-primary">
              Pengalaman Pasien Digital &amp; Integrasi Lanjutan
            </span>
            <h3 className="text-xl font-extrabold text-foreground mt-1 mb-5">
              Add-On Digital Pendukung Perjalanan Pasien
            </h3>
            <div className="grid sm:grid-cols-2 gap-3.5">
              {digitalAddOns.map(({ icon: Icon, title, desc }) => (
                <div
                  key={title}
                  className="group p-4 rounded-2xl bg-surface border border-border/70 hover:border-accent/40 hover:shadow-md transition-all duration-300"
                >
                  <div className="flex items-center gap-2.5 mb-1.5">
                    <div className="w-9 h-9 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0 group-hover:bg-primary group-hover:text-white transition-all duration-300">
                      <Icon className="w-4.5 h-4.5" />
                    </div>
                    <p className="font-extrabold text-foreground text-sm">{title}</p>
                  </div>
                  <p className="text-xs text-foreground/60 leading-relaxed font-light">{desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* AI-Assisted Hospital */}
          <div className="bg-gradient-to-br from-primary to-accent text-white rounded-3xl p-6 sm:p-8 shadow-xl shadow-primary/10 relative overflow-hidden">
            <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-white via-transparent to-transparent"></div>
            <div className="relative z-10">
              <span className="text-xs font-extrabold uppercase tracking-wider text-white/80">
                Solusi SIMRS.ID di Era AI
              </span>
              <h3 className="text-xl font-extrabold mt-1 mb-6">Menuju AI-Assisted Hospital</h3>
              <div className="space-y-3.5">
                {aiAddOns.map(({ icon: Icon, title, desc }) => (
                  <div
                    key={title}
                    className="p-4 rounded-2xl bg-white/10 border border-white/20"
                  >
                    <div className="flex items-center gap-2.5 mb-1.5">
                      <Icon className="w-4 h-4 shrink-0" />
                      <p className="font-extrabold text-sm">{title}</p>
                    </div>
                    <p className="text-xs text-white/85 leading-relaxed">{desc}</p>
                  </div>
                ))}
              </div>
              <p className="text-[11px] text-white/70 mt-5">
                *Ketersediaan add-on &amp; kapabilitas AI disesuaikan dengan status rilis
                modul, paket, hasil assessment, serta kebijakan keamanan data rumah sakit.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
