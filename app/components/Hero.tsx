import Image from "next/image";

export default function Hero() {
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

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8 py-20 z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div className="space-y-8 text-center lg:text-left">
            {/* Badge */}
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-primary/10 border border-primary/20 backdrop-blur-sm">
              <span className="text-sm font-bold tracking-wide text-primary uppercase">
                #1 SIMRS & E-Rekam Medis Terintegrasi
              </span>
            </div>

            {/* Main Heading */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-foreground leading-tight">
              <span className="block text-primary">Satu Aplikasi</span>
              <span className="block mt-2">
                Ready to Custom sesuai Kebutuhan{" "}
                <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                  Faskes Anda
                </span>
              </span>
            </h1>

            {/* Description */}
            <p className="max-w-2xl mx-auto lg:mx-0 text-lg md:text-xl text-foreground/70 leading-relaxed font-normal">
              Mulai dari Administrasi Pasien, Pelayanan Medis, E-Rekam Medis
              (EMR) terstandar HL7 FHIR, hingga Laporan Keuangan. Semua tersedia
              secara real-time di{" "}
              <span className="font-bold text-primary">SIMRS</span>
              <span className="font-bold text-accent">.ID</span>.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-4">
              <a
                href="#features"
                className="group inline-flex items-center justify-center px-8 py-4 text-base font-bold text-white bg-primary hover:bg-primary-dark rounded-full transition-all duration-300 shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/40 hover:-translate-y-1"
              >
                Lihat Selengkapnya
                <svg
                  className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2.5}
                    d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                  />
                </svg>
              </a>
              <a
                href="#contact"
                className="inline-flex items-center justify-center px-8 py-4 text-base font-bold text-foreground bg-surface hover:bg-surface-dim rounded-full transition-all duration-300 border border-border shadow-sm hover:shadow hover:-translate-y-1 hover:border-accent/30 hover:text-accent"
              >
                Coba Demo Gratis
              </a>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-12 border-t border-border/40 mt-8">
              <div className="space-y-1">
                <div className="text-3xl font-extrabold text-primary">50+</div>
                <div className="text-xs font-semibold text-foreground/60 uppercase tracking-wider">
                  Mitra Faskes
                </div>
              </div>
              <div className="space-y-1">
                <div className="text-3xl font-extrabold text-primary">
                  2,000+
                </div>
                <div className="text-xs font-semibold text-foreground/60 uppercase tracking-wider">
                  Dokter Aktif
                </div>
              </div>
              <div className="space-y-1">
                <div className="text-3xl font-extrabold text-accent">100%</div>
                <div className="text-xs font-semibold text-foreground/60 uppercase tracking-wider">
                  SatuSehat Kemenkes
                </div>
              </div>
            </div>
          </div>

          {/* Right Content - Mockup Image */}
          <div className="relative hidden lg:block h-[500px] w-full">
            {/* Main Image */}
            <div className="absolute top-0 right-0 w-[95%] h-[95%] rounded-[2.5rem] overflow-hidden shadow-2xl shadow-primary/10 border-4 border-surface">
              <Image
                src="/hero_simrs.png"
                alt="SIMRS.ID Dashboard Mockup"
                fill
                className="object-cover hover:scale-105 transition-transform duration-700"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/10 to-transparent"></div>
            </div>

            {/* Overlapping Floating Element */}
            <div className="absolute bottom-5 left-0 bg-surface/90 backdrop-blur-xl p-5 rounded-3xl shadow-xl shadow-black/5 border border-white/40 max-w-[280px] transform hover:-translate-y-2 transition-transform duration-300">
              <div className="flex items-center space-x-4 mb-3">
                <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center">
                  <svg
                    className="w-6 h-6 text-accent"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2.5}
                      d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                    />
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-bold text-foreground">
                    Aman & Terenkripsi
                  </p>
                  <p className="text-xs text-foreground/60">
                    Sertifikasi ISO 27001
                  </p>
                </div>
              </div>
              <div className="h-2 w-full bg-surface-dim rounded-full overflow-hidden">
                <div className="h-full bg-accent w-[100%] rounded-full animate-pulse"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
