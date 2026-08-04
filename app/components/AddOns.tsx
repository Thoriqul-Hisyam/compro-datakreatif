import {
  Smartphone,
  Banknote,
  UserCog,
  Boxes,
  Nfc,
  Microscope,
  Scan,
  Video,
  House,
  MessageCircle,
  Building2,
  Tv,
  HardHat,
} from "lucide-react";

const addOns = [
  {
    title: "Web Booking & Mobile App",
    description: "Pendaftaran & booking jadwal dokter mandiri oleh pasien lewat website maupun aplikasi mobile.",
    icon: <Smartphone className="w-6 h-6" strokeWidth={1.75} />,
  },
  {
    title: "Sistem Manajemen Keuangan",
    description: "Pengelolaan keuangan faskes secara menyeluruh, dari anggaran hingga pelaporan keuangan terpadu.",
    icon: <Banknote className="w-6 h-6" strokeWidth={1.75} />,
  },
  {
    title: "Sistem Manajemen Kepegawaian",
    description: "Manajemen SDM lanjutan meliputi jadwal shift, kinerja, hingga pengembangan karier pegawai.",
    icon: <UserCog className="w-6 h-6" strokeWidth={1.75} />,
  },
  {
    title: "Sistem Manajemen Asset",
    description: "Pencatatan & pemeliharaan aset medis maupun non-medis, lengkap dengan riwayat perawatan.",
    icon: <Boxes className="w-6 h-6" strokeWidth={1.75} />,
  },
  {
    title: "RFID/NFC Integration",
    description: "Identifikasi pasien, aset, & pegawai otomatis menggunakan teknologi RFID/NFC.",
    icon: <Nfc className="w-6 h-6" strokeWidth={1.75} />,
  },
  {
    title: "LIS (Laboratorium Information System)",
    description: "Sistem informasi laboratorium terintegrasi alat lab & pelaporan hasil secara digital.",
    icon: <Microscope className="w-6 h-6" strokeWidth={1.75} />,
  },
  {
    title: "RIS (Sistem Informasi Radiologi/PACS)",
    description: "Sistem informasi radiologi dengan integrasi PACS untuk pengelolaan gambar medis.",
    icon: <Scan className="w-6 h-6" strokeWidth={1.75} />,
  },
  {
    title: "Tele Medis",
    description: "Konsultasi dokter jarak jauh secara video call, lengkap dengan resep digital.",
    icon: <Video className="w-6 h-6" strokeWidth={1.75} />,
  },
  {
    title: "Home Care",
    description: "Manajemen layanan perawatan pasien di rumah, terjadwal dan termonitor oleh tenaga medis.",
    icon: <House className="w-6 h-6" strokeWidth={1.75} />,
  },
  {
    title: "CRM (Whatsapp Marketing)",
    description: "Kelola hubungan & komunikasi pasien melalui broadcast dan reminder otomatis via WhatsApp.",
    icon: <MessageCircle className="w-6 h-6" strokeWidth={1.75} />,
  },
  {
    title: "Klinik Satelit / Cabang",
    description: "Kelola beberapa cabang klinik/faskes dalam satu sistem yang saling terhubung secara real-time.",
    icon: <Building2 className="w-6 h-6" strokeWidth={1.75} />,
  },
  {
    title: "Digital Signage Display",
    description: "Tampilan informasi & antrian digital di layar TV untuk ruang tunggu dan area publik.",
    icon: <Tv className="w-6 h-6" strokeWidth={1.75} />,
  },
  {
    title: "EOS (Engineer On-Site)",
    description: "Dukungan teknisi lapangan siaga di lokasi untuk instalasi, pemeliharaan, dan penanganan cepat.",
    icon: <HardHat className="w-6 h-6" strokeWidth={1.75} />,
  },
];

export default function AddOns() {
  return (
    <section id="addons" className="py-24 bg-surface relative">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-accent/10 border border-accent/20 mb-6">
            <span className="text-sm font-bold text-accent tracking-wide uppercase">Add On Module</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold text-foreground mb-6">
            Modul Tambahan Sesuai Kebutuhan Faskes Anda
          </h2>
          <p className="text-lg text-foreground/70 font-normal">
            Lengkapi SIMRS.ID dengan modul add on pilihan untuk memperluas layanan dan operasional faskes Anda.
          </p>
        </div>

        {/* Add On Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {addOns.map((item, index) => (
            <div
              key={index}
              className="group flex items-start space-x-4 bg-surface-dim border border-border/80 rounded-2xl p-5 hover:border-accent/50 hover:shadow-xl hover:shadow-accent/5 transition-all duration-300"
            >
              <div className="shrink-0 inline-flex items-center justify-center w-11 h-11 rounded-xl bg-accent/10 text-accent group-hover:bg-accent group-hover:text-white transition-all duration-300 shadow-sm">
                {item.icon}
              </div>
              <div>
                <h3 className="text-sm font-extrabold text-foreground mb-1.5 leading-snug">
                  {item.title}
                </h3>
                <p className="text-xs text-foreground/60 leading-relaxed font-light">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
