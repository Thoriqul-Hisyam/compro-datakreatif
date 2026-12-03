"use client";

import Header from "../components/Header";
import Footer from "../components/Footer";
import Contact from "../components/Contact";
import { useLeadForm } from "../components/LeadCapture";
import { Handshake, TrendingUp, Tag } from "lucide-react";

const PARTNERSHIP_MODELS = [
  {
    icon: Handshake,
    title: "Referral / Introducer",
    desc: "Membuka akses dan memperkenalkan prospek; proses assessment dan delivery dikelola bersama sesuai kesepakatan.",
  },
  {
    icon: TrendingUp,
    title: "Reseller",
    desc: "Mitra melakukan pemasaran dan penjualan; presales dapat didukung mitra, after-sales dan delivery mengikuti pembagian tanggung jawab.",
  },
  {
    icon: Tag,
    title: "White Label",
    desc: "Produk menggunakan identitas brand mitra dengan ketentuan lisensi, legalitas, dukungan, dan batas layanan yang disepakati.",
  },
];

export default function WhitelabelPage() {
  const { openLeadForm } = useLeadForm();

  return (
    <>
      <Header />
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative overflow-hidden pt-32 pb-20 lg:pt-40 lg:pb-28">
          {/* Radial brand gradients */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/10 via-background to-background -z-20"></div>
          
          <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10">
            <svg className="absolute inset-0 w-full h-full opacity-[0.03]" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern id="diagonalLines" width="60" height="60" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                  <line x1="0" y1="0" x2="0" y2="60" stroke="currentColor" strokeWidth="1"></line>
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#diagonalLines)"></rect>
            </svg>
            <div className="absolute top-40 right-20 w-64 h-64 rounded-full border border-primary/10 animate-pulse"></div>
            <div className="absolute bottom-20 left-40 w-80 h-80 rounded-full border border-accent/10"></div>
          </div>

          <div className="w-full px-6 lg:px-12 xl:px-16 relative z-10">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              {/* Left Column - Hero Content */}
              <div className="flex flex-col gap-6 text-left">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="inline-flex items-center justify-center border px-4 py-1.5 text-xs font-bold tracking-wide text-primary uppercase bg-primary/10 border-primary/20 rounded-full shadow-sm">
                    <svg className="w-3.5 h-3.5 mr-1.5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    Official Partner
                  </span>
                  <span className="inline-flex items-center justify-center border px-4 py-1.5 text-xs font-bold tracking-wide text-accent uppercase bg-accent/10 border-accent/20 rounded-full shadow-sm">
                    <svg className="w-3.5 h-3.5 mr-1.5 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 12H9.01M12 12H12.01M15 12H15.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                    </svg>
                    White Label
                  </span>
                </div>

                <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-foreground leading-[1.15]">
                  Miliki Produk SIMRS <br />
                  <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                    Dengan Brand Sendiri
                  </span>
                </h1>
                
                <p className="text-lg text-foreground/75 leading-relaxed max-w-lg font-normal">
                  Layanan Whitelabel memungkinkan Anda menjual kembali SIMRS canggih kami menggunakan identitas perusahaan Anda sepenuhnya. Tanpa coding, langsung jualan.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 pt-2">
                  <a
                    href="#contact"
                    className="inline-flex items-center justify-center px-8 py-4 text-base font-bold text-white bg-gradient-to-r from-primary to-primary-light hover:from-accent hover:to-accent-light rounded-full transition-all duration-300 shadow-lg shadow-primary/20 hover:shadow-accent/30 hover:-translate-y-0.5"
                  >
                    Ajukan Kemitraan
                    <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  </a>
                  <a
                    href="#keunggulan"
                    className="inline-flex items-center justify-center px-8 py-4 text-base font-bold text-foreground/80 hover:text-primary bg-surface/50 border border-border/80 rounded-full hover:bg-surface transition-all duration-300 shadow-sm"
                  >
                    Pelajari Skema
                  </a>
                </div>

                <div className="flex items-center gap-8 pt-6 border-t border-border/50">
                  <div className="flex flex-col">
                    <span className="text-3xl font-extrabold text-foreground">100+</span>
                    <span className="text-sm text-foreground/60">Mitra Bergabung</span>
                  </div>
                  <div className="w-px h-10 bg-border"></div>
                  <div className="flex flex-col">
                    <span className="text-3xl font-extrabold text-foreground">Rp 0</span>
                    <span className="text-sm text-foreground/60">Biaya Setup Awal</span>
                  </div>
                </div>
              </div>

              {/* Right Column - Premium Dashboard Mockup Card */}
              <div className="relative group lg:ml-4">
                <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-accent/20 blur-3xl rounded-full transform scale-90 -z-10 group-hover:scale-95 transition-transform duration-500"></div>
                <div className="relative w-full aspect-[16/10] bg-surface-dim/80 backdrop-blur-md rounded-2xl overflow-hidden shadow-2xl border border-border/60 transform transition-transform hover:scale-[1.01] duration-500 flex flex-col">
                  {/* Browser Bar */}
                  <div className="h-10 bg-surface border-b border-border/60 flex items-center px-4 gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-400"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                    <div className="w-3 h-3 rounded-full bg-green-400"></div>
                    <div className="ml-4 h-4 w-40 bg-surface-dim rounded-full border border-border/40"></div>
                  </div>

                  {/* Browser Content */}
                  <div className="flex-1 flex p-4 gap-4">
                    {/* Mock Sidebar */}
                    <div className="w-14 flex flex-col gap-3 pt-2 border-r border-border/40 pr-2 shrink-0">
                      <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/25"></div>
                      <div className="w-10 h-10 rounded-xl bg-foreground/5"></div>
                      <div className="w-10 h-10 rounded-xl bg-foreground/5"></div>
                      <div className="w-10 h-10 rounded-xl bg-foreground/5"></div>
                    </div>

                    {/* Mock Workspace */}
                    <div className="flex-1 flex flex-col gap-4">
                      <div className="flex justify-between items-center">
                        <div className="h-6 w-32 bg-foreground/15 rounded-lg"></div>
                        <div className="flex gap-2">
                          <div className="h-8 w-8 rounded-full bg-accent/20"></div>
                          <div className="h-8 w-20 rounded-lg bg-primary/20"></div>
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-12 gap-4 h-24">
                        <div className="col-span-4 rounded-xl bg-foreground/5 border border-border/40 p-3 flex flex-col justify-end">
                          <div className="flex items-end h-12 gap-1 justify-between px-1">
                            <div style={{ height: "40%" }} className="w-full bg-primary/60 rounded-t-sm"></div>
                            <div style={{ height: "70%" }} className="w-full bg-primary/80 rounded-t-sm"></div>
                            <div style={{ height: "50%" }} className="w-full bg-accent/70 rounded-t-sm"></div>
                          </div>
                        </div>
                        <div className="col-span-8 rounded-xl bg-foreground/5 border border-border/40 p-3 relative overflow-hidden flex items-center justify-center">
                          <div className="w-12 h-12 rounded-full border-4 border-primary/20 border-t-primary animate-spin"></div>
                        </div>
                      </div>

                      <div className="flex-1 rounded-xl bg-foreground/5 border border-border/40 p-3 space-y-2">
                        <div className="flex items-center justify-between border-b border-border/20 pb-1.5">
                          <div className="h-3 w-28 bg-foreground/15 rounded"></div>
                          <div className="h-3 w-12 bg-foreground/10 rounded"></div>
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="h-3 w-24 bg-foreground/15 rounded"></div>
                          <div className="h-3 w-10 bg-foreground/10 rounded"></div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Overlaid Brand Cover */}
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-surface/90 backdrop-blur-md border border-border/60 p-6 rounded-2xl shadow-xl flex flex-col items-center z-10 text-center max-w-[240px]">
                    <div className="text-foreground/40 text-[10px] font-bold uppercase tracking-widest mb-1">
                      Powered by SIMRS.ID
                    </div>
                    <div className="text-xl font-extrabold text-foreground tracking-wide flex items-center gap-1.5">
                      <img src="/logo%20dk.png" alt="Logo" className="w-6 h-6 object-contain" />
                      YOUR BRAND
                    </div>
                  </div>
                </div>

                {/* Floating Tags */}
                <div className="absolute -right-6 top-10 bg-surface border border-border/60 rounded-2xl p-3 shadow-lg flex items-center gap-3">
                  <div className="p-2 bg-green-500/10 rounded-xl">
                    <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-[10px] text-foreground/50 font-bold uppercase tracking-wider">Profit Margin</p>
                    <p className="text-sm font-extrabold text-foreground">Sangat Tinggi</p>
                  </div>
                </div>

                <div className="absolute -left-6 bottom-10 bg-surface border border-border/60 rounded-2xl p-3 shadow-lg flex items-center gap-3">
                  <div className="p-2 bg-primary/10 rounded-xl">
                    <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-[10px] text-foreground/50 font-bold uppercase tracking-wider">Lisensi Resmi</p>
                    <p className="text-sm font-extrabold text-foreground">HAKI Terjamin</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section id="keunggulan" className="py-20 lg:py-28 bg-surface relative border-y border-border/50">
          <div className="w-full px-6 lg:px-12 xl:px-16">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <span className="inline-flex items-center justify-center rounded-full bg-primary/10 text-primary border border-primary/20 px-4 py-1.5 text-xs font-bold uppercase tracking-wider mb-4">
                Keunggulan
              </span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-foreground mb-6">
                Mengapa Memilih Whitelabel?
              </h2>
              <p className="text-lg text-foreground/70 max-w-2xl mx-auto font-light">
                Akselerasi pertumbuhan bisnis IT kesehatan Anda dengan pondasi teknologi yang sudah teruji dan bersertifikasi lengkap.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {/* Card 1 */}
              <div className="group bg-surface-dim hover:bg-surface border border-border/60 hover:border-primary/50 rounded-3xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between">
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-all duration-300">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-3">Hemat Biaya</h3>
                  <p className="text-foreground/75 leading-relaxed font-light text-sm">
                    Tanpa biaya riset dan pengembangan yang mahal. Langsung siap jual kembali dengan sistem margin keuntungan penuh untuk Anda.
                  </p>
                </div>
              </div>

              {/* Card 2 */}
              <div className="group bg-surface-dim hover:bg-surface border border-border/60 hover:border-primary/50 rounded-3xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between">
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-all duration-300">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-3">Hemat Waktu</h3>
                  <p className="text-foreground/75 leading-relaxed font-light text-sm">
                    Go-to-market lebih cepat. Produk sudah matang, teruji oleh puluhan faskes, dan selalu terupdate dengan aturan regulasi terbaru.
                  </p>
                </div>
              </div>

              {/* Card 3 */}
              <div className="group bg-surface-dim hover:bg-surface border border-border/60 hover:border-primary/50 rounded-3xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between">
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-all duration-300">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-3">Fasilitas HAKI</h3>
                  <p className="text-foreground/75 leading-relaxed font-light text-sm">
                    Legalitas Anda terjamin dengan pengurusan HAKI (Hak Kekayaan Intelektual) atas nama brand Anda untuk kredibilitas tender di institusi.
                  </p>
                </div>
              </div>

              {/* Card 4 */}
              <div className="group bg-surface-dim hover:bg-surface border border-border/60 hover:border-primary/50 rounded-3xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between">
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-all duration-300">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-3">Ekspansi Bisnis</h3>
                  <p className="text-foreground/75 leading-relaxed font-light text-sm">
                    Perluas portofolio produk IT Anda seketika tanpa membutuhkan tim teknis/developer tambahan. Fokus saja pada branding & sales.
                  </p>
                </div>
              </div>

              {/* Card 5 */}
              <div className="group bg-surface-dim hover:bg-surface border border-border/60 hover:border-primary/50 rounded-3xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between">
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-all duration-300">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-3">Diversifikasi Produk</h3>
                  <p className="text-foreground/75 leading-relaxed font-light text-sm">
                    Tawarkan solusi SIMRS lengkap, rekam medis (EMR), dan antrean online faskes melengkapi ekosistem layanan digital Anda saat ini.
                  </p>
                </div>
              </div>

              {/* Card 6 (Promo Card) */}
              <div className="relative group rounded-3xl p-8 shadow-xl bg-gradient-to-br from-primary to-accent text-white flex flex-col justify-between overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-xl"></div>
                <div className="relative z-10 flex flex-col h-full justify-between">
                  <div>
                    <div className="w-12 h-12 rounded-2xl bg-white/20 flex items-center justify-center mb-6">
                      <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.907c.961 0 1.36 1.243.577 1.835l-3.97 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.971-2.888a1 1 0 00-1.176 0l-3.97 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.97-2.888c-.784-.57-.38-1.835.577-1.835h4.907a1 1 0 00.95-.69l1.519-4.674z" />
                      </svg>
                    </div>
                    <h3 className="text-xl font-bold mb-2">Siap untuk Sukses?</h3>
                    <p className="text-white/80 leading-relaxed font-light text-sm mb-6">
                      Jadilah bagian dari akselerasi digitalisasi kesehatan di Indonesia dengan brand Anda sendiri.
                    </p>
                  </div>
                  <a
                    href="#contact"
                    className="w-full text-center bg-white text-primary font-bold py-3.5 px-6 rounded-2xl shadow-md hover:bg-slate-50 transition-colors duration-300 text-sm"
                  >
                    Hubungi Kami
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Kemitraan White Label Section */}
        <section id="kemitraan" className="py-20 lg:py-28 bg-background">
          <div className="w-full px-6 lg:px-12 xl:px-16">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <span className="inline-flex items-center justify-center rounded-full bg-primary/10 text-primary border border-primary/20 px-4 py-1.5 text-xs font-bold uppercase tracking-wider mb-4">
                Kemitraan White Label
              </span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-foreground mb-6">
                Mitra membawa pasar, tim SIMRS.ID mendukung solusi
              </h2>
              <p className="text-lg text-foreground/70 max-w-2xl mx-auto font-light">
                Mitra fokus pada relasi pasar, penjualan dan pemahaman kebutuhan pelanggan. Tim SIMRS.ID mendukung fondasi produk, pengembangan, implementasi dan eskalasi teknis sesuai skema kemitraan.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {PARTNERSHIP_MODELS.map(({ icon: Icon, title, desc }) => (
                <div
                  key={title}
                  className="bg-surface-dim border border-border/60 rounded-3xl p-8 shadow-sm"
                >
                  <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-6">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-3">{title}</h3>
                  <p className="text-foreground/75 leading-relaxed font-light text-sm">{desc}</p>
                </div>
              ))}
            </div>

            <p className="text-sm text-foreground/60 text-center mt-10">
              Level kemitraan, margin, wilayah, deal registration, SLA, dukungan presales dan after-sales ditetapkan dalam perjanjian B2B.
            </p>
            <div className="flex justify-center mt-6">
              <a
                href="#contact"
                className="inline-flex items-center justify-center px-8 py-4 text-base font-bold text-white bg-primary hover:bg-primary-dark rounded-full shadow-lg shadow-primary/20 transition-all duration-300"
              >
                Diskusikan Kemitraan
              </a>
            </div>
          </div>
        </section>

        {/* CTA Banner Section */}
        <section className="py-20 lg:py-28 bg-gradient-to-br from-primary/10 to-accent/5 relative overflow-hidden">
          <div className="absolute inset-0 opacity-20 pointer-events-none">
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary rounded-full blur-[150px]"></div>
            <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-accent rounded-full blur-[150px]"></div>
          </div>
          <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-foreground mb-6">
              Mulai Bisnis SIMRS Anda Hari Ini
            </h2>
            <p className="text-lg text-foreground/70 mb-10 max-w-2xl mx-auto font-light">
              Peluang tidak datang dua kali. Dapatkan akses ke teknologi rekam medis & SIMRS terbaik dengan merek Anda sendiri dan jangkau pasar Faskes sekarang.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => openLeadForm("Whitelabel CTA Banner")}
                className="inline-flex items-center justify-center px-8 py-4 text-base font-bold text-white bg-green-500 hover:bg-green-600 rounded-full shadow-lg shadow-green-500/20 hover:scale-105 transition-all duration-300"
              >
                <svg className="w-5 h-5 mr-2 fill-current" viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg">
                  <path d="M13.601 2.326A7.85 7.85 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c0 1.399.366 2.76 1.057 3.965L0 16l4.204-1.102a7.9 7.9 0 0 0 3.79.965h.004c4.368 0 7.926-3.558 7.93-7.93A7.9 7.9 0 0 0 13.6 2.326zM7.994 14.521a6.6 6.6 0 0 1-3.356-.92l-.24-.144-2.494.654.666-2.433-.156-.251a6.56 6.56 0 0 1-1.007-3.505c0-3.626 2.957-6.584 6.591-6.584a6.56 6.56 0 0 1 4.66 1.931 6.56 6.56 0 0 1 1.928 4.66c-.004 3.639-2.961 6.592-6.592 6.592m3.615-4.934c-.197-.099-1.17-.578-1.353-.646-.182-.065-.315-.099-.445.099-.133.197-.513.646-.627.775-.114.133-.232.148-.43.05-.197-.1-.836-.308-1.592-.985-.59-.525-.985-1.175-1.103-1.372-.114-.198-.011-.304.088-.403.087-.088.197-.232.296-.346.1-.114.133-.198.198-.33.065-.134.034-.248-.015-.347-.05-.099-.445-1.076-.612-1.47-.16-.389-.323-.335-.445-.34-.114-.007-.247-.007-.38-.007a.73.73 0 0 0-.529.247c-.182.198-.691.677-.691 1.654s.71 1.049.81 2.049c.098.133 1.394 2.132 3.383 2.992.47.205.84.326 1.129.418.475.152.904.129 1.246.08.38-.058 1.171-.48 1.338-.943.164-.464.164-.86.114-.943-.049-.084-.182-.133-.38-.232"></path>
                </svg>
                Hubungi Tim Whitelabel
              </button>
            </div>
          </div>
        </section>

        {/* Lead Capture Form Section */}
        <Contact />
      </main>
      <Footer />
    </>
  );
}
