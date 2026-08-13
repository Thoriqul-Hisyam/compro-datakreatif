"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  Database,
  Building2,
  Stethoscope,
  ClipboardList,
  LayoutDashboard,
  Calculator,
  CheckCircle2,
  Settings2,
  Workflow,
  Puzzle,
} from "lucide-react";

const SLIDES = [
  {
    id: "trust",
    badge: "Sudah Beroperasi Sejak Tahun 2014",
    title: (
      <>
        <span className="block text-primary">Investasi Pasti.</span>
        <span className="block mt-2">Sudah Terbukti.</span>
      </>
    ),
    description:
      "Lebih dari satu dekade, puluhan faskes menggantungkan operasionalnya pada sistem kami. Temukan rahasia bagaimana SIMRS.ID berdiri stabil memproses jutaan antrian pasien tanpa henti dan anti-error.",
    ctaLabel: "Ungkap Rahasianya",
    ctaHref: "#about",
  },
  {
    id: "compliance",
    badge: "Kepatuhan BPJS & SatuSehat",
    title: (
      <>
        <span className="block">Bridging & Pemberkasan BPJS</span>
        <span className="block mt-2 text-primary">
          Mudah, Satu Sehat Terkoneksi.
        </span>
      </>
    ),
    description:
      "Integrasi VClaim BPJS dan Satu Sehat berjalan mulus tanpa membebani server. Sistem kami memudahkan tim administrasi memproses pemberkasan klaim, menghemat waktu dan tenaga faskes Anda.",
    ctaLabel: "Lihat Cara Kerjanya",
    ctaHref: "#integration",
  },
  {
    id: "workflow",
    badge: "Didesain Untuk Nakes",
    title: (
      <>
        <span className="block">ERM User Friendly</span>
        <span className="block mt-2 text-primary">Mudah dan Praktis!</span>
      </>
    ),
    description:
      "Sistem canggih tak berguna jika menyulitkan staf. SIMRS.ID super intuitif dengan manajemen user sesuai tupoksi (role-based), sehingga dokter dan perawat bisa fokus merawat pasien lewat E-RM cerdas tanpa banyak klik.",
    ctaLabel: "Minta Demo Sistem",
    ctaHref: "#contact",
  },
  {
    id: "finance",
    badge: "Jasa Medis Transparan",
    title: (
      <>
        <span className="block">Hitung Jasa Dokter & Jasa Resep</span>
        <span className="block mt-2 text-primary">
          Otomatis, Cepat, Akurat!
        </span>
      </>
    ),
    description:
      "Berapa lama waktu terkuras rekap fee dokter & jasa resep tiap akhir bulan? Ucapkan selamat tinggal pada kalkulasi manual — sistem kami hitung semuanya instan, transparan, dan akurat hingga digit terakhir.",
    ctaLabel: "Buktikan Akurasinya",
    ctaHref: "#services",
  },
  {
    id: "custom",
    badge: "Kustomisasi Tanpa Batas",
    title: (
      <>
        <span className="block">Ready to Custom,</span>
        <span className="block mt-2 text-primary">Sesuai Alur RS.</span>
      </>
    ),
    description:
      "Setiap faskes punya alur kerja yang unik. SIMRS.ID siap disesuaikan mengikuti SOP dan kebutuhan spesifik rumah sakit, puskesmas, atau klinik Anda — tanpa memaksa tim Anda mengubah cara kerja demi sistem.",
    ctaLabel: "Diskusikan Kebutuhan Anda",
    ctaHref: "#contact",
  },
];

const AUTOPLAY_MS = 7000;

function HeroPhotoFrame({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="absolute top-0 right-0 w-[95%] h-[95%] rounded-[2.5rem] overflow-hidden shadow-2xl shadow-primary/10 border-4 border-surface animate-heroFade">
      <Image
        src={src}
        alt={alt}
        fill
        sizes="576px"
        className="object-cover hover:scale-105 transition-transform duration-700"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-primary/10 to-transparent"></div>
    </div>
  );
}

function HeroVisual({ id }: { id: string }) {
  if (id === "compliance") {
    return (
      <>
        <HeroPhotoFrame
          src="/hero_compliance.jpg"
          alt="Monitoring klaim BPJS di SIMRS.ID dengan data pasien tersensor"
        />

        <div className="absolute top-8 right-8 px-3 py-1.5 bg-surface/95 backdrop-blur-xl rounded-full shadow-lg border border-white/40 text-xs font-bold text-foreground/80 flex items-center gap-2 animate-heroFade">
          <ShieldCheck className="w-4 h-4 text-primary" />
          Sesuai Standar BPJS
        </div>

        <div className="absolute bottom-5 left-0 bg-surface/90 backdrop-blur-xl p-5 rounded-3xl shadow-xl shadow-black/5 border border-white/40 max-w-[300px] animate-heroFade">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
              <Database className="w-5 h-5 text-primary" />
            </div>
            <span className="text-xs font-extrabold text-foreground">
              SIMRS.ID
            </span>
            <div className="flex-1 h-px bg-gradient-to-r from-primary to-accent" />
            <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center flex-shrink-0">
              <Building2 className="w-5 h-5 text-accent" />
            </div>
          </div>
          <p className="text-xs text-foreground/60 mb-2">
            BPJS & SatuSehat tersinkron real-time
          </p>
          <span className="inline-flex items-center text-[10px] font-bold text-accent uppercase tracking-widest px-3 py-1 bg-accent/10 rounded-full animate-pulse">
            Real-time Sync
          </span>
        </div>
      </>
    );
  }

  if (id === "workflow") {
    const items = [
      {
        icon: Stethoscope,
        title: "E-RM Dokter",
        desc: "Input resep & diagnosa 1 klik",
      },
      {
        icon: ClipboardList,
        title: "Asuhan Keperawatan",
        desc: "Form CPPT ringkas & rapi",
      },
      {
        icon: LayoutDashboard,
        title: "Dasbor Manajemen",
        desc: "Kontrol penuh akses & laporan RS",
      },
    ];

    return (
      <>
        <HeroPhotoFrame
          src="/hero_workflow.jpg"
          alt="Perawat mengisi E-Rekam Medis di SIMRS.ID"
        />

        <div className="absolute bottom-5 left-0 right-5 bg-surface/90 backdrop-blur-xl p-4 rounded-3xl shadow-xl shadow-black/5 border border-white/40 animate-heroFade flex flex-col gap-2">
          {items.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="flex items-center gap-3">
              <div className="w-9 h-9 flex-shrink-0 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                <Icon className="w-4.5 h-4.5" />
              </div>
              <div>
                <p className="text-xs font-extrabold text-foreground leading-tight">
                  {title}
                </p>
                <p className="text-[11px] text-foreground/60 leading-tight">
                  {desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </>
    );
  }

  if (id === "finance") {
    const rows = ["Jasa Pelayanan", "Jasa Resep", "Bagi Hasil Paramedis"];

    return (
      <>
        <HeroPhotoFrame
          src="/hero_finance.jpg"
          alt="Dasbor laporan pendapatan pelayanan SIMRS.ID"
        />

        <div className="absolute bottom-5 left-0 right-5 bg-surface/90 backdrop-blur-xl p-4 rounded-3xl shadow-xl shadow-black/5 border border-white/40 animate-heroFade flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-primary/10 rounded-full text-[11px] font-bold text-primary">
              <Calculator className="w-3.5 h-3.5" />
              Auto-Calculate
            </div>
            <div className="px-3 py-1 bg-accent/10 rounded-full text-[11px] font-bold text-accent">
              100% Akurat
            </div>
          </div>
          <div className="flex flex-col gap-2">
            {rows.map((label) => (
              <div
                key={label}
                className="flex items-center justify-between bg-surface rounded-xl border border-border px-3 py-2"
              >
                <span className="text-xs font-bold text-foreground/80">
                  {label}
                </span>
                <span className="flex items-center gap-1 text-[11px] font-extrabold text-green-600 dark:text-green-400">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Selesai
                </span>
              </div>
            ))}
          </div>
        </div>
      </>
    );
  }

  if (id === "custom") {
    const items = [
      {
        icon: Workflow,
        title: "Alur Kerja Fleksibel",
        desc: "Menyesuaikan SOP faskes Anda",
      },
      {
        icon: Puzzle,
        title: "Modul Sesuai Kebutuhan",
        desc: "Aktifkan fitur yang relevan saja",
      },
      {
        icon: Settings2,
        title: "Konfigurasi Mandiri",
        desc: "Atur tampilan & laporan sendiri",
      },
    ];

    return (
      <>
        <HeroPhotoFrame
          src="/hero_software.png"
          alt="Kustomisasi alur kerja SIMRS.ID sesuai kebutuhan rumah sakit"
        />

        <div className="absolute bottom-5 left-0 right-5 bg-surface/90 backdrop-blur-xl p-4 rounded-3xl shadow-xl shadow-black/5 border border-white/40 animate-heroFade flex flex-col gap-2">
          {items.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="flex items-center gap-3">
              <div className="w-9 h-9 flex-shrink-0 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                <Icon className="w-4.5 h-4.5" />
              </div>
              <div>
                <p className="text-xs font-extrabold text-foreground leading-tight">
                  {title}
                </p>
                <p className="text-[11px] text-foreground/60 leading-tight">
                  {desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </>
    );
  }

  // "trust"
  return (
    <>
      <div className="absolute top-0 right-0 w-[95%] h-[95%] rounded-[2.5rem] overflow-hidden shadow-2xl shadow-primary/10 border-4 border-surface animate-heroFade">
        <Image
          src="/hero_simrs.png"
          alt="SIMRS.ID Dashboard Mockup"
          fill
          sizes="576px"
          className="object-cover hover:scale-105 transition-transform duration-700"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary/10 to-transparent"></div>
      </div>

      <div className="absolute bottom-5 left-0 bg-surface/90 backdrop-blur-xl p-5 rounded-3xl shadow-xl shadow-black/5 border border-white/40 max-w-[280px] transform hover:-translate-y-2 transition-transform duration-300 animate-heroFade">
        <div className="flex items-center space-x-4 mb-3">
          <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center">
            <ShieldCheck className="w-6 h-6 text-accent" />
          </div>
          <div>
            <p className="text-sm font-bold text-foreground">
              Aman & Terenkripsi
            </p>
            <p className="text-xs text-foreground/60">Sertifikasi ISO 27001</p>
          </div>
        </div>
        <div className="h-2 w-full bg-surface-dim rounded-full overflow-hidden">
          <div className="h-full bg-accent w-[100%] rounded-full animate-pulse"></div>
        </div>
      </div>

      <div className="absolute -top-2 -left-4 bg-surface/95 backdrop-blur-xl p-4 rounded-3xl shadow-xl shadow-black/5 border border-white/40 flex items-center gap-4 animate-heroFade">
        <div className="pr-4 border-r border-border/60">
          <div className="text-2xl font-extrabold text-primary leading-none whitespace-nowrap">
            10+ Tahun
          </div>
          <div className="text-[10px] font-semibold text-foreground/60 uppercase tracking-wider mt-1 whitespace-nowrap">
            Teruji di Lapangan
          </div>
        </div>
        <div className="flex flex-col items-start gap-1.5">
          <span className="px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-[10px] font-bold text-primary whitespace-nowrap">
            Stabil
          </span>
          <span className="px-3 py-1 rounded-full bg-accent/10 border border-accent/20 text-[10px] font-bold text-accent whitespace-nowrap">
            Skalabel
          </span>
        </div>
      </div>
    </>
  );
}

export default function Hero() {
  const [active, setActive] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const resetTimer = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setActive((prev) => (prev + 1) % SLIDES.length);
    }, AUTOPLAY_MS);
  }, []);

  useEffect(() => {
    resetTimer();
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [resetTimer]);

  const handleSelect = (index: number) => {
    setActive((index + SLIDES.length) % SLIDES.length);
    resetTimer();
  };

  const slide = SLIDES[active];

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background pt-24"
      onMouseEnter={() => {
        if (timerRef.current) clearInterval(timerRef.current);
      }}
      onMouseLeave={resetTimer}
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/10 via-background to-background"></div>

      {/* Decorative Blobs */}
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-primary/20 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob"></div>
      <div className="absolute top-48 -left-24 w-72 h-72 bg-accent/10 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-2000"></div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8 py-20 z-10 w-full">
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
              className="max-w-2xl mx-auto lg:mx-0 text-lg md:text-xl text-foreground/70 leading-relaxed font-normal animate-heroFade h-[190px] md:h-[145px] overflow-hidden"
            >
              {slide.description}
            </p>

            {/* CTA Buttons */}
            <div
              key={`cta-${slide.id}`}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-4 animate-heroFade"
            >
              <a
                href={slide.ctaHref}
                className="group inline-flex items-center justify-center px-8 py-4 text-base font-bold text-white bg-primary hover:bg-primary-dark rounded-full transition-all duration-300 shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/40 hover:-translate-y-1"
              >
                {slide.ctaLabel}
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center justify-center px-8 py-4 text-base font-bold text-foreground bg-surface hover:bg-surface-dim rounded-full transition-all duration-300 border border-border shadow-sm hover:shadow hover:-translate-y-1 hover:border-accent/30 hover:text-accent"
              >
                Coba Demo Gratis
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

          {/* Right Content - Slide Visual */}
          <div className="relative hidden lg:block h-[500px] w-full">
            <HeroVisual key={slide.id} id={slide.id} />
          </div>
        </div>
      </div>
    </section>
  );
}
