"use client";

import { useState } from "react";
import Image from "next/image";

export default function Contact() {
  const [nama, setNama] = useState("");
  const [faskes, setFaskes] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [email, setEmail] = useState("");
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
        kebutuhan,
        source: "Formulir Pengajuan Demo",
      }),
    }).catch(() => {
      // Jangan blokir lead ke WA meskipun gagal tersimpan ke sheet.
    });

    const lines = [
      "Halo SIMRS.ID, saya ingin mengajukan permintaan demo.",
      "",
      `*Nama:* ${nama || "-"}`,
      `*Faskes/RS:* ${faskes || "-"}`,
      `*No. WhatsApp:* ${whatsapp || "-"}`,
      `*Email:* ${email || "-"}`,
      `*Kebutuhan Modul:* ${kebutuhan || "-"}`,
    ];
    const text = encodeURIComponent(lines.join("\n"));
    window.open(`https://wa.me/6285284005300?text=${text}`, "_blank");
  };

  return (
    <section id="contact" className="py-24 bg-surface relative overflow-hidden">
      {/* Decorative Blob */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/5 rounded-full mix-blend-screen filter blur-[120px] opacity-60"></div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
            <span className="text-sm font-bold tracking-wide text-primary uppercase">Hubungi Kami</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold text-foreground mb-6">
            Dapatkan Demo Gratis & Konsultasi SIMRS
          </h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto font-normal leading-relaxed">
            Tim ahli kami siap membantu menganalisis kebutuhan digitalisasi rumah sakit, puskesmas, atau klinik Anda.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 bg-surface-dim border border-border/50 rounded-[3rem] overflow-hidden shadow-2xl">

          {/* Left Column - Image */}
          <div className="relative h-[400px] lg:h-auto min-h-[500px]">
            <Image
              src="/contact_simrs.png"
              alt="SIMRS.ID Team collaborating"
              fill
              sizes="(min-width: 1024px) 576px, 100vw"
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
                  <div className="text-xs font-medium text-white/60">Email Sales & Demo</div>
                  <div className="text-sm font-bold text-white">info@simrs.id</div>
                </div>
              </div>

              <div className="flex items-center group bg-white/10 backdrop-blur-xl rounded-2xl p-4 border border-white/20">
                <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div className="ml-4">
                  <div className="text-xs font-medium text-white/60">Kantor Kami</div>
                  <div className="text-sm font-bold text-white">Indonesia</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Contact Form */}
          <div className="p-8 md:p-12 lg:p-16 flex flex-col justify-center">
            <h3 className="text-2xl font-extrabold text-foreground mb-2">Formulir Pengajuan Demo</h3>
            <p className="text-foreground/50 mb-8 font-light">Tim sales kami akan menghubungi Anda dalam waktu 24 jam.</p>

            <form className="space-y-5" onSubmit={(e) => { e.preventDefault(); handleSubmit(); }}>
              <div className="space-y-2">
                <label className="text-sm font-bold text-foreground/80 ml-1">Nama Lengkap</label>
                <input
                  type="text"
                  value={nama}
                  onChange={(e) => setNama(e.target.value)}
                  placeholder="Contoh: dr. John Doe"
                  className="w-full bg-surface border border-border rounded-xl px-4 py-3 text-foreground placeholder:text-foreground/30 focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all font-medium text-sm"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-foreground/80 ml-1">Nama Faskes / Rumah Sakit</label>
                  <input
                    type="text"
                    value={faskes}
                    onChange={(e) => setFaskes(e.target.value)}
                    placeholder="Contoh: RSUD Pratama"
                    className="w-full bg-surface border border-border rounded-xl px-4 py-3 text-foreground placeholder:text-foreground/30 focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all font-medium text-sm"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-foreground/80 ml-1">Nomor WhatsApp</label>
                  <input
                    type="tel"
                    value={whatsapp}
                    onChange={(e) => setWhatsapp(e.target.value)}
                    placeholder="Contoh: 085284005300"
                    className="w-full bg-surface border border-border rounded-xl px-4 py-3 text-foreground placeholder:text-foreground/30 focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all font-medium text-sm"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-foreground/80 ml-1">Email Resmi</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Contoh: info@rumahsakit.go.id"
                  className="w-full bg-surface border border-border rounded-xl px-4 py-3 text-foreground placeholder:text-foreground/30 focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all font-medium text-sm"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-foreground/80 ml-1">Rincian Kebutuhan Modul</label>
                <textarea
                  rows={4}
                  value={kebutuhan}
                  onChange={(e) => setKebutuhan(e.target.value)}
                  placeholder="Contoh: Kebutuhan E-Rekam Medis poli rawat jalan terintegrasi BPJS Kesehatan..."
                  className="w-full bg-surface border border-border rounded-xl px-4 py-3 text-foreground placeholder:text-foreground/30 focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all resize-none font-medium text-sm"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-green-500 hover:bg-green-600 text-white font-bold py-4 rounded-xl transition-colors duration-300 shadow-lg shadow-green-500/20 flex justify-center items-center group text-sm md:text-base"
              >
                <svg className="w-5 h-5 mr-2 fill-current" viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg">
                  <path d="M13.601 2.326A7.85 7.85 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c0 1.399.366 2.76 1.057 3.965L0 16l4.204-1.102a7.9 7.9 0 0 0 3.79.965h.004c4.368 0 7.926-3.558 7.93-7.93A7.9 7.9 0 0 0 13.6 2.326zM7.994 14.521a6.6 6.6 0 0 1-3.356-.92l-.24-.144-2.494.654.666-2.433-.156-.251a6.56 6.56 0 0 1-1.007-3.505c0-3.626 2.957-6.584 6.591-6.584a6.56 6.56 0 0 1 4.66 1.931 6.56 6.56 0 0 1 1.928 4.66c-.004 3.639-2.961 6.592-6.592 6.592m3.615-4.934c-.197-.099-1.17-.578-1.353-.646-.182-.065-.315-.099-.445.099-.133.197-.513.646-.627.775-.114.133-.232.148-.43.05-.197-.1-.836-.308-1.592-.985-.59-.525-.985-1.175-1.103-1.372-.114-.198-.011-.304.088-.403.087-.088.197-.232.296-.346.1-.114.133-.198.198-.33.065-.134.034-.248-.015-.347-.05-.099-.445-1.076-.612-1.47-.16-.389-.323-.335-.445-.34-.114-.007-.247-.007-.38-.007a.73.73 0 0 0-.529.247c-.182.198-.691.677-.691 1.654s.71 1.049.81 2.049c.098.133 1.394 2.132 3.383 2.992.47.205.84.326 1.129.418.475.152.904.129 1.246.08.38-.058 1.171-.48 1.338-.943.164-.464.164-.86.114-.943-.049-.084-.182-.133-.38-.232"></path>
                </svg>
                Kirim Permintaan Demo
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
