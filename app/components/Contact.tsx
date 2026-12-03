"use client";

import { useState } from "react";
import Image from "next/image";

const PERAN_OPTIONS = [
  "Owner / Yayasan / Grup RS",
  "Direktur Rumah Sakit",
  "Manajemen / Kepala Unit",
  "Kepala IT / Sistem Informasi",
  "Dokter / Komite Medik / Keperawatan",
];

const SKEMA_OPTIONS = [
  "Belum menentukan (Butuh Assessment)",
  "Paket Lite / Professional",
  "Paket Enterprise / Exclusive",
  "Skema KSO Sewa / Source Code",
  "Skema OTC / Fee for Service / Whitelabel",
];

const inputClass =
  "w-full bg-surface border border-border rounded-xl px-4 py-3 text-foreground placeholder:text-foreground/30 focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all font-medium text-sm";

export default function Contact() {
  const [nama, setNama] = useState("");
  const [peran, setPeran] = useState("");
  const [faskes, setFaskes] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [email, setEmail] = useState("");
  const [skema, setSkema] = useState(SKEMA_OPTIONS[0]);
  const [kebutuhan, setKebutuhan] = useState("");

  const handleSubmit = () => {
    // Fire-and-forget: tidak di-await agar window.open di bawah masih dianggap
    // hasil langsung dari klik pengguna (browser memblokir popup yang terbuka
    // setelah sebuah await/async gap).
    fetch("/api/lead", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        nama,
        faskes,
        whatsapp,
        email,
        kebutuhan: `Jabatan: ${peran || "-"} | Minat: ${skema} | ${kebutuhan}`,
        source: "Formulir Pengajuan Demo",
      }),
    }).catch(() => {
      // Jangan blokir lead ke WA meskipun gagal tersimpan ke sheet.
    });

    const lines = [
      "Halo Tim SIMRS.ID, saya ingin mengajukan permintaan demo.",
      "",
      `*Nama:* ${nama || "-"}`,
      `*Jabatan/Peran:* ${peran || "-"}`,
      `*Faskes/RS:* ${faskes || "-"}`,
      `*No. WhatsApp:* ${whatsapp || "-"}`,
      `*Email:* ${email || "-"}`,
      `*Minat Paket/Kerja Sama:* ${skema}`,
      `*Kebutuhan Modul:* ${kebutuhan || "-"}`,
    ];
    const text = encodeURIComponent(lines.join("\n"));
    window.open(`https://wa.me/6285284005300?text=${text}`, "_blank");
  };

  return (
    <section id="hubungi-kami" className="py-24 bg-surface relative overflow-hidden">
      {/* Decorative Blob */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/5 rounded-full mix-blend-screen filter blur-[120px] opacity-60"></div>

      <div className="w-full px-6 lg:px-12 xl:px-16 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
            <span className="text-sm font-bold tracking-wide text-primary uppercase">Hubungi Kami</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold text-foreground mb-6">
            Rumah Sakit Hebat Dimulai dari Sistem yang Tepat
          </h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto font-normal leading-relaxed">
            Kami tidak datang sekadar menawarkan aplikasi — tim konsultan dan presales
            SIMRS.ID siap memetakan tantangan operasional rumah sakit Anda dan
            mendemonstrasikan alur kerja sesuai peran Direksi, Dokter, Manajemen, maupun IT.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 bg-surface-dim border border-border/50 rounded-[3rem] overflow-hidden shadow-2xl">
          {/* Left Column - Image */}
          <div className="relative h-[400px] lg:h-auto min-h-[500px]">
            <Image
              src="/contact_simrs.png"
              alt="Tim Konsultan SIMRS.ID"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>

            {/* Floating Info Cards on Image */}
            <div className="absolute bottom-8 left-8 right-8 flex flex-col space-y-4">
              <div className="flex items-center group bg-white/10 backdrop-blur-xl rounded-2xl p-4 border border-white/20">
                <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div className="ml-4">
                  <div className="text-xs font-medium text-white/60">Email Sales &amp; Demo</div>
                  <div className="text-sm font-bold text-white">info@simrs.id</div>
                </div>
              </div>

              <div className="flex items-center group bg-white/10 backdrop-blur-xl rounded-2xl p-4 border border-white/20">
                <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.94.725l.548 2.2a1 1 0 01-.321.988l-1.305.98a10.582 10.582 0 004.872 4.872l.98-1.305a1 1 0 01.988-.321l2.2.548a1 1 0 01.725.94V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <div className="ml-4">
                  <div className="text-xs font-medium text-white/60">WhatsApp Konsultasi</div>
                  <div className="text-sm font-bold text-white">+62 852-8400-5300</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Contact Form */}
          <div className="p-8 md:p-12 lg:p-16 flex flex-col justify-center">
            <h3 className="text-2xl font-extrabold text-foreground mb-2">Formulir Pengajuan Demo &amp; Assessment</h3>
            <p className="text-foreground/50 mb-8 font-light">
              Tim konsultan kami akan menghubungi Anda maksimal dalam 1x24 jam kerja.
            </p>

            <form className="space-y-5" onSubmit={(e) => { e.preventDefault(); handleSubmit(); }}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-foreground/80 ml-1">Nama Lengkap *</label>
                  <input
                    type="text"
                    required
                    value={nama}
                    onChange={(e) => setNama(e.target.value)}
                    placeholder="dr. Budi Santoso / Ibu Siti"
                    className={inputClass}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-foreground/80 ml-1">Jabatan / Peran *</label>
                  <select
                    required
                    value={peran}
                    onChange={(e) => setPeran(e.target.value)}
                    className={inputClass}
                  >
                    <option value="">Pilih Jabatan</option>
                    {PERAN_OPTIONS.map((o) => (
                      <option key={o}>{o}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-foreground/80 ml-1">Nama Rumah Sakit / Faskes *</label>
                  <input
                    type="text"
                    required
                    value={faskes}
                    onChange={(e) => setFaskes(e.target.value)}
                    placeholder="RS Umum Harapan Bersama"
                    className={inputClass}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-foreground/80 ml-1">Nomor WhatsApp *</label>
                  <input
                    type="tel"
                    required
                    value={whatsapp}
                    onChange={(e) => setWhatsapp(e.target.value)}
                    placeholder="0812-xxxx-xxxx"
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-foreground/80 ml-1">Email Resmi *</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="nama@rumahsakit.co.id"
                    className={inputClass}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-foreground/80 ml-1">Minat Paket / Kerja Sama</label>
                  <select
                    value={skema}
                    onChange={(e) => setSkema(e.target.value)}
                    className={inputClass}
                  >
                    {SKEMA_OPTIONS.map((o) => (
                      <option key={o}>{o}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-foreground/80 ml-1">
                  Rincian Kebutuhan Modul atau Tantangan Saat Ini
                </label>
                <textarea
                  rows={4}
                  value={kebutuhan}
                  onChange={(e) => setKebutuhan(e.target.value)}
                  placeholder="Contoh: Ingin integrasi RME + Back Office Keuangan, atau rencana migrasi dari SIMRS lama..."
                  className={`${inputClass} resize-none`}
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-green-500 hover:bg-green-600 text-white font-bold py-4 rounded-xl transition-colors duration-300 shadow-lg shadow-green-500/20 flex justify-center items-center group text-sm md:text-base"
              >
                Kirim Permintaan Demo &amp; Assessment
                <svg className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
