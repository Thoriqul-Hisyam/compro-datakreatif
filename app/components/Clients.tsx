export default function Clients() {
  const hospitalNames = [
    "RSJ Menur Surabaya",
    "RST dr. Soedjono Magelang",
    "RSUD dr. Soeroto Ngawi",
    "Rumkital Ilyas Tarakan",
    "RSIA Pondok Tjandra",
    "RSUD Gambiran Kediri",
    "RS Mata Masyarakat Jatim",
    "RS Tk. II Udayana Denpasar",
  ];

  return (
    <section id="clients" className="py-24 bg-surface-dim relative overflow-hidden">
      {/* Decorative Gradients */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-primary/5 rounded-full mix-blend-screen filter blur-[100px] opacity-50"></div>
      
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="text-center mb-20">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
            <span className="text-sm font-bold tracking-wide text-primary uppercase">Faskes Pengguna</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold text-foreground mb-6">
            SIMRS.ID Dipercaya Oleh Berbagai Faskes
          </h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto font-normal leading-relaxed">
            Mulai dari Rumah Sakit Umum Daerah, Rumah Sakit Swasta, hingga Klinik Pratama di berbagai daerah di Indonesia.
          </p>
        </div>
      </div>

      {/* Infinite Marquee Strip */}
      <div className="relative flex overflow-x-hidden w-full group mb-24">
        {/* Fading Edges */}
        <div className="absolute top-0 left-0 w-32 h-full bg-gradient-to-r from-surface-dim to-transparent z-10"></div>
        <div className="absolute top-0 right-0 w-32 h-full bg-gradient-to-l from-surface-dim to-transparent z-10"></div>

        <div className="flex animate-marquee group-hover:[animation-play-state:paused]">
          {[...hospitalNames, ...hospitalNames].map((name, index) => (
            <div
              key={index}
              className="flex-shrink-0 w-56 md:w-64 mx-4 flex flex-col items-center justify-center p-6 bg-surface/80 backdrop-blur-sm rounded-3xl border border-border/40 hover:border-primary/40 hover:bg-surface transition-all duration-300 group/card cursor-pointer"
            >
              <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center group-hover/card:bg-primary/20 transition-all duration-300 mb-3">
                <svg
                  className="w-6 h-6 text-primary group-hover/card:text-accent transition-colors duration-300"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                  />
                </svg>
              </div>
              <div className="text-sm font-extrabold text-foreground/80 group-hover/card:text-primary transition-colors text-center tracking-wide line-clamp-1">
                {name}
              </div>
              <div className="text-[10px] text-foreground/40 mt-1 uppercase font-bold">Klien SIMRS.ID</div>
            </div>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        {/* Trust Indicators */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-surface rounded-3xl p-8 border border-border hover:border-primary/30 transition-all duration-500 hover:shadow-2xl hover:shadow-primary/5 group relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-full transition-transform duration-500 group-hover:scale-150"></div>
            <div className="relative z-10">
              <h3 className="text-5xl font-black text-primary mb-3">50<span className="text-accent">+</span></h3>
              <p className="text-foreground/85 font-extrabold text-lg mb-2">Rumah Sakit & Klinik</p>
              <p className="text-foreground/50 text-sm font-light leading-relaxed">Telah mengimplementasikan SIMRS.ID sebagai software utama operasional harian.</p>
            </div>
          </div>
          
          <div className="bg-surface rounded-3xl p-8 border border-border hover:border-primary/30 transition-all duration-500 hover:shadow-2xl hover:shadow-primary/5 group relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-full transition-transform duration-500 group-hover:scale-150"></div>
            <div className="relative z-10">
              <h3 className="text-5xl font-black text-primary mb-3">2,000<span className="text-accent">+</span></h3>
              <p className="text-foreground/85 font-extrabold text-lg mb-2">Dokter & Nakes</p>
              <p className="text-foreground/50 text-sm font-light leading-relaxed">Menggunakan modul rekam medis elektronik (SOAP/Resep/KIE) setiap hari.</p>
            </div>
          </div>

          <div className="bg-surface rounded-3xl p-8 border border-border hover:border-primary/30 transition-all duration-500 hover:shadow-2xl hover:shadow-primary/5 group relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-full transition-transform duration-500 group-hover:scale-150"></div>
            <div className="relative z-10">
              <h3 className="text-5xl font-black text-primary mb-3">5jt<span className="text-accent">+</span></h3>
              <p className="text-foreground/85 font-extrabold text-lg mb-2">Pasien Terlayani</p>
              <p className="text-foreground/50 text-sm font-light leading-relaxed">Database pasien terkelola dengan aman, terintegrasi identitas SatuSehat NIK.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
