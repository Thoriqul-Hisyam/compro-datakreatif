"use client";

import { useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight, CheckCircle2 } from "lucide-react";

const SLIDES = [
  {
    id: "one-system",
    badge: "01 · One Hospital System",
    title: "1 Aplikasi untuk Semua Kebutuhan Sistem Rumah Sakit.",
    description:
      "Satu ekosistem yang menghubungkan pelayanan klinis, penunjang, farmasi, administrasi, keuangan, SDM, aset dan dashboard manajemen.",
    bullets: [
      "Dari pendaftaran hingga kasir dan pasien pulang.",
      "Pelayanan, penunjang dan back office dalam ekosistem terhubung.",
      "Modul dan add-on dapat dipilih sesuai kebutuhan dan paket.",
    ],
    sideLabel: "One Connected Ecosystem",
    sideTitle: "Satu platform. Banyak proses. Satu kendali.",
    sideText: "Ruang lingkup modul ditetapkan berdasarkan paket dan kontrak.",
  },
  {
    id: "user-friendly",
    badge: "02 · User Friendly",
    title: "Mudah Dipakai. Praktis Dikerjakan. Lengkap Kebutuhannya.",
    description:
      "Antarmuka dirancang agar alur kerja lebih mudah dipahami oleh petugas pendaftaran, dokter, perawat, farmasi, penunjang, kasir hingga manajemen.",
    bullets: [
      "Alur kerja terstruktur sesuai peran pengguna.",
      "Akses informasi dan proses pelayanan dalam satu sistem.",
      "Mengurangi pekerjaan berulang dan perpindahan aplikasi.",
    ],
    sideLabel: "SIMRS.ID",
    sideTitle: "Mudah untuk digunakan. Lengkap untuk diandalkan.",
    sideText: "Dirancang untuk kebutuhan operasional fasilitas kesehatan.",
  },
  {
    id: "investasi",
    badge: "03 · Investasi",
    title: "Investasi Pasti. Sudah Terbukti.",
    description:
      "Bangun fondasi digital rumah sakit dengan solusi yang telah dikembangkan dan digunakan sejak 2014. Investasi diarahkan pada efisiensi proses, keterlacakan transaksi dan kendali operasional.",
    bullets: [
      "Pengalaman pengembangan SIMRS sejak 2014.",
      "Skema pengadaan dan kerja sama yang fleksibel.",
      "Ruang lingkup, biaya dan deliverable dibahas sejak assessment.",
    ],
    sideLabel: "Value-Driven",
    sideTitle: "Investasi teknologi yang bekerja untuk operasional RS.",
    sideText:
      "Nilai dan hasil implementasi mengikuti kebutuhan serta kondisi setiap rumah sakit.",
  },
  {
    id: "jasa",
    badge: "04 · Jasa Dokter & Resep",
    title: "Hitung Jasa Dokter & Jasa Resep Otomatis, Cepat, Akurat!",
    description:
      "Perhitungan jasa dapat ditelusuri dari aktivitas pelayanan dan transaksi yang tercatat, sesuai formula serta kebijakan remunerasi rumah sakit.",
    bullets: [
      "Perhitungan jasa dokter berdasarkan parameter yang disepakati.",
      "Perhitungan jasa resep/layanan farmasi sesuai aturan RS.",
      "Rekapitulasi untuk verifikasi dan proses pembayaran.",
    ],
    sideLabel: "Financial Accuracy",
    sideTitle: "Transaksi tercatat. Perhitungan lebih terkendali.",
    sideText: "Formula, sumber data dan otorisasi mengikuti kebijakan rumah sakit.",
  },
  {
    id: "bridging",
    badge: "05 · Bridging & Regulasi",
    title: "Bridging & Pemberkasan BPJS Lebih Mudah. SATUSEHAT Terkoneksi.",
    description:
      "Dukung pertukaran data dan alur administrasi melalui integrasi yang tersedia dan dikonfigurasi sesuai kebutuhan, kesiapan akses serta ketentuan masing-masing platform.",
    bullets: [
      "Dukungan alur BPJS dan pemberkasan klaim.",
      "Integrasi SATUSEHAT sesuai ruang lingkup dan kesiapan faskes.",
      "Dokumentasi pelayanan lebih terstruktur untuk proses verifikasi.",
    ],
    sideLabel: "Connected Care",
    sideTitle: "Kurangi input berulang. Jaga kesinambungan data.",
    sideText:
      "Jenis integrasi dan status koneksi perlu dikonfirmasi saat assessment.",
  },
  {
    id: "custom",
    badge: "06 · Fleksibel & Custom",
    title: "Ready to Custom. Mengikuti Alur Kerja Rumah Sakit.",
    description:
      "Setiap rumah sakit memiliki SOP, struktur organisasi dan kebutuhan layanan yang berbeda. SIMRS.ID dapat dikonfigurasi dan dikembangkan berdasarkan prioritas serta kesepakatan ruang lingkup.",
    bullets: [
      "Penyesuaian alur, form, hak akses dan laporan.",
      "Assessment kebutuhan sebelum penetapan pekerjaan.",
      "Pengembangan bertahap dengan prioritas yang jelas.",
    ],
    sideLabel: "Flexible Workflow",
    sideTitle: "Bukan RS yang dipaksa mengikuti software.",
    sideText: "Customisasi mengikuti paket, hasil assessment dan perjanjian proyek.",
  },
  {
    id: "ai",
    badge: "07 · AI-Powered",
    title: "Didukung AI. Waktu Petugas Lebih Bernilai.",
    description:
      "AI menjadi asisten untuk mempercepat dokumentasi, komunikasi dan analisis—dengan tenaga kesehatan dan petugas tetap memegang kendali atas keputusan.",
    bullets: [
      "Voice-to-text untuk membantu penyusunan SOAP.",
      "Text-to-voice untuk mendukung pemanggilan antrean/pasien.",
      "Dashboard analytics untuk membaca tren dan indikator manajemen.",
      "AI Claim untuk membantu pemeriksaan kelengkapan dan indikasi risiko klaim.",
    ],
    sideLabel: "Human + AI",
    sideTitle: "Lebih cepat memahami data. Lebih siap mengambil keputusan.",
    sideText: "Hasil AI wajib ditinjau; penerapan bergantung modul, integrasi dan konfigurasi.",
  },
  {
    id: "crm",
    badge: "08 · CRM WhatsApp",
    title: "Pasien Terhubung. Relasi Terjaga. Rumah Sakit Bertumbuh.",
    description:
      "CRM WhatsApp membantu rumah sakit menjaga komunikasi dengan pasien secara lebih terencana, dari pengingat layanan hingga edukasi dan tindak lanjut.",
    bullets: [
      "Pengingat jadwal kontrol dan kunjungan.",
      "Informasi layanan, edukasi kesehatan dan kampanye terarah.",
      "Follow-up pasien serta pengelolaan prospek layanan.",
      "Dukungan pengembangan telemedicine dan homecare sesuai layanan RS.",
    ],
    sideLabel: "Patient Engagement",
    sideTitle: "Jangan berhenti saat pasien pulang.",
    sideText:
      "Pengiriman pesan mengikuti persetujuan, kebijakan privasi dan aturan kanal WhatsApp.",
  },
];

export default function Hero() {
  const [active, setActive] = useState(0);

  const handleSelect = (index: number) => {
    setActive((index + SLIDES.length) % SLIDES.length);
  };

  const slide = SLIDES[active];

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background pt-24"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/10 via-background to-background"></div>

      {/* Decorative Blobs */}
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-primary/20 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob"></div>
      <div className="absolute top-48 -left-24 w-72 h-72 bg-accent/10 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-2000"></div>

      <div className="relative w-full px-6 lg:px-12 xl:px-16 py-20 z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div className="space-y-8 text-center lg:text-left">
            {/* Badge */}
            <div
              key={`badge-${slide.id}`}
              className="inline-flex items-center px-4 py-2 rounded-full bg-primary/10 border border-primary/20 backdrop-blur-sm animate-heroFade"
            >
              <span className="text-sm font-bold tracking-wide text-primary uppercase">
                {slide.badge}
              </span>
            </div>

            {/* Main Heading */}
            <h1
              key={`title-${slide.id}`}
              className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-foreground leading-tight animate-heroFade min-h-[112px] md:min-h-[142px] lg:min-h-[172px] flex flex-col justify-center"
            >
              {slide.title}
            </h1>

            {/* Description */}
            <p
              key={`desc-${slide.id}`}
              className="max-w-2xl mx-auto lg:mx-0 text-lg md:text-xl text-foreground/70 leading-relaxed font-normal animate-heroFade min-h-[120px] md:min-h-[135px]"
            >
              {slide.description}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-4">
              <a
                href="#contact"
                className="group inline-flex items-center justify-center px-8 py-4 text-base font-bold text-white bg-primary hover:bg-primary-dark rounded-full transition-all duration-300 shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/40 hover:-translate-y-1"
              >
                Jadwalkan Demo Gratis
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="#features"
                className="inline-flex items-center justify-center px-8 py-4 text-base font-bold text-foreground bg-surface hover:bg-surface-dim rounded-full transition-all duration-300 border border-border shadow-sm hover:shadow hover:-translate-y-1 hover:border-accent/30 hover:text-accent"
              >
                Jelajahi Modul
              </a>
            </div>

            {/* Slider Controls */}
            <div className="flex items-center gap-4 justify-center lg:justify-start pt-8 mt-8 border-t border-border/40">
              <button
                type="button"
                onClick={() => handleSelect(active - 1)}
                aria-label="Slide sebelumnya"
                className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-foreground/60 hover:border-primary hover:text-primary transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <div className="flex items-center">
                {SLIDES.map((s, i) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => handleSelect(i)}
                    aria-label={`Ke slide ${i + 1}`}
                    className="flex items-center justify-center h-6 px-2"
                  >
                    <span
                      className={`h-2 rounded-full transition-all duration-300 ${
                        i === active
                          ? "w-8 bg-primary"
                          : "w-2 bg-border hover:bg-primary/40"
                      }`}
                    />
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => handleSelect(active + 1)}
                aria-label="Slide berikutnya"
                className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-foreground/60 hover:border-primary hover:text-primary transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Right Content - Slide Detail */}
          <div
            key={slide.id}
            className="relative hidden lg:flex flex-col justify-center gap-4 h-[500px] w-full animate-heroFade"
          >
            <div className="bg-surface rounded-[2rem] border border-border p-8 shadow-2xl shadow-primary/10">
              <p className="text-xs font-extrabold tracking-widest text-primary uppercase mb-5">
                Poin Utama
              </p>
              <ul className="space-y-4">
                {slide.bullets.map((b) => (
                  <li key={b} className="flex gap-3 text-sm font-medium text-foreground/80">
                    <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                    {b}
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-gradient-to-br from-primary to-accent text-white rounded-[2rem] p-8 shadow-xl">
              <p className="text-[10px] font-bold tracking-widest text-white/70 uppercase">
                {slide.sideLabel}
              </p>
              <p className="text-2xl font-extrabold leading-tight mt-2">
                {slide.sideTitle}
              </p>
              <p className="text-sm text-white/80 mt-3">{slide.sideText}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
