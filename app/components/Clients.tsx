import Image from "next/image";

export default function Clients() {
  const clients = [
    {
      name: "RS PKU Muhammadiyah Pamotan",
      logo: "/client-mitra/rs-pku-muhammadiyah-pamotan.avif",
    },
    { name: "RSUD RH. Satibi", logo: "/client-mitra/rsud-rh-satibi.avif" },
    {
      name: "Klinik Utama Mitra Medika Tambakan",
      logo: "/client-mitra/klinik-mitra-medika-tambakan.avif",
    },
    {
      name: "RS Adhyaksa Banten",
      logo: "/client-mitra/rs-adhyaksa-banten.avif",
    },
    { name: "XLSmart", logo: "/client-mitra/xlsmart.avif" },
    {
      name: "PT Asia Infra Teknologi",
      logo: "/client-mitra/asia-infra-teknologi.avif",
    },
  ];

  return (
    <section
      id="clients"
      className="py-24 bg-surface-dim relative overflow-hidden"
    >
      {/* Decorative Gradients */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-primary/5 rounded-full mix-blend-screen filter blur-[100px] opacity-50"></div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="text-center mb-20">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
            <span className="text-sm font-bold tracking-wide text-primary uppercase">
              Faskes & Mitra Kami
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold text-foreground mb-6">
            SIMRS.ID Dipercaya Oleh Berbagai Faskes & Mitra
          </h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto font-normal leading-relaxed">
            Mulai dari Rumah Sakit Umum Daerah, Rumah Sakit Swasta, Klinik
            Pratama, hingga mitra korporasi di berbagai daerah di Indonesia.
          </p>
        </div>
      </div>

      {/* Infinite Marquee Strip */}
      <div className="relative flex overflow-x-hidden w-full group mb-24">
        {/* Fading Edges */}
        <div className="absolute top-0 left-0 w-32 h-full bg-gradient-to-r from-surface-dim to-transparent z-10"></div>
        <div className="absolute top-0 right-0 w-32 h-full bg-gradient-to-l from-surface-dim to-transparent z-10"></div>

        <div className="flex animate-marquee group-hover:[animation-play-state:paused]">
          {[...clients, ...clients].map((client, index) => (
            <div
              key={index}
              className="flex-shrink-0 w-56 md:w-64 mx-4 flex flex-col items-center justify-center p-6 bg-surface/80 backdrop-blur-sm rounded-3xl border border-border/40 hover:border-primary/40 hover:bg-surface transition-all duration-300 group/card cursor-pointer"
            >
              <div className="relative w-full h-16 mb-3">
                <Image
                  src={client.logo}
                  alt={client.name}
                  fill
                  className="object-contain"
                  sizes="224px"
                />
              </div>
              <div className="text-sm font-extrabold text-foreground/80 group-hover/card:text-primary transition-colors text-center tracking-wide line-clamp-1">
                {client.name}
              </div>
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
              <h3 className="text-5xl font-black text-primary mb-3">
                50<span className="text-accent">+</span>
              </h3>
              <p className="text-foreground/85 font-extrabold text-lg mb-2">
                Rumah Sakit & Klinik
              </p>
              <p className="text-foreground/50 text-sm font-light leading-relaxed">
                Telah mengimplementasikan SIMRS.ID sebagai software utama
                operasional harian.
              </p>
            </div>
          </div>

          <div className="bg-surface rounded-3xl p-8 border border-border hover:border-primary/30 transition-all duration-500 hover:shadow-2xl hover:shadow-primary/5 group relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-full transition-transform duration-500 group-hover:scale-150"></div>
            <div className="relative z-10">
              <h3 className="text-5xl font-black text-primary mb-3">
                2,000<span className="text-accent">+</span>
              </h3>
              <p className="text-foreground/85 font-extrabold text-lg mb-2">
                Dokter & Nakes
              </p>
              <p className="text-foreground/50 text-sm font-light leading-relaxed">
                Menggunakan modul rekam medis elektronik (SOAP/Resep/KIE) setiap
                hari.
              </p>
            </div>
          </div>

          <div className="bg-surface rounded-3xl p-8 border border-border hover:border-primary/30 transition-all duration-500 hover:shadow-2xl hover:shadow-primary/5 group relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-full transition-transform duration-500 group-hover:scale-150"></div>
            <div className="relative z-10">
              <h3 className="text-5xl font-black text-primary mb-3">
                5jt<span className="text-accent">+</span>
              </h3>
              <p className="text-foreground/85 font-extrabold text-lg mb-2">
                Pasien Terlayani
              </p>
              <p className="text-foreground/50 text-sm font-light leading-relaxed">
                Database pasien terkelola dengan aman, terintegrasi identitas
                SatuSehat NIK.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
