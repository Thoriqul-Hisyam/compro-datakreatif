import Image from "next/image";

const clients = [
  { name: "RS PKU Muhammadiyah Pamotan", logo: "/client-mitra/rs-pku-muhammadiyah-pamotan.avif" },
  { name: "RSUD RH. Satibi", logo: "/client-mitra/rsud-rh-satibi.avif" },
  { name: "Klinik Utama Mitra Medika Tambakan", logo: "/client-mitra/klinik-mitra-medika-tambakan.avif" },
  { name: "RS Adhyaksa Banten", logo: "/client-mitra/rs-adhyaksa-banten.avif" },
  { name: "XLSmart", logo: "/client-mitra/xlsmart.avif" },
  { name: "PT Asia Infra Teknologi", logo: "/client-mitra/asia-infra-teknologi.avif" },
];

const metrics = [
  {
    value: "50+",
    label: "Rumah Sakit & Klinik",
    desc: "Mengandalkan SIMRS.ID untuk operasional pelayanan harian.",
    accent: false,
  },
  {
    value: "2.000+",
    label: "Dokter & Tenaga Kesehatan",
    desc: "Menggunakan RME (SOAP, e-Resep, Asuhan Keperawatan) setiap hari.",
    accent: false,
  },
  {
    value: "5 Jt+",
    label: "Pasien Terlayani",
    desc: "Data pasien terkelola aman dan terhubung ke ekosistem kesehatan nasional.",
    accent: true,
  },
];

export default function Clients() {
  return (
    <section id="clients" className="py-24 bg-surface-dim relative overflow-hidden">
      {/* Decorative Gradients */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-primary/5 rounded-full mix-blend-screen filter blur-[100px] opacity-50"></div>

      <div className="w-full px-6 lg:px-12 xl:px-16 relative z-10">
        <div className="text-center mb-20">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
            <span className="text-sm font-bold tracking-wide text-primary uppercase">
              Faskes &amp; Mitra Kami
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold text-foreground mb-6">
            Dipercaya Berbagai Rumah Sakit, Klinik &amp; Mitra Korporasi
          </h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto font-normal leading-relaxed">
            Mulai dari RSUD, Rumah Sakit Swasta, Klinik Utama, hingga mitra infrastruktur
            teknologi di Indonesia.
          </p>
        </div>
      </div>

      {/* Infinite Marquee Strip */}
      <div className="relative flex overflow-x-hidden w-full group mb-20">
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

      <div className="w-full px-6 lg:px-12 xl:px-16 relative z-10 space-y-12">
        {/* Impact Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {metrics.map((m) => (
            <div
              key={m.label}
              className="bg-surface rounded-3xl p-8 border border-border hover:border-primary/30 transition-all duration-500 hover:shadow-2xl hover:shadow-primary/5 group relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-full transition-transform duration-500 group-hover:scale-150"></div>
              <div className="relative z-10">
                <h3 className={`text-5xl font-black mb-3 ${m.accent ? "text-accent" : "text-primary"}`}>
                  {m.value}
                </h3>
                <p className="text-foreground/85 font-extrabold text-lg mb-2">{m.label}</p>
                <p className="text-foreground/60 text-sm font-light leading-relaxed">{m.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Implementation Method */}
        <div className="rounded-3xl bg-surface border border-border p-8 md:p-10">
          <span className="text-xs font-bold uppercase tracking-wider text-primary">
            Peralihan Tanpa Mengganggu Pelayanan
          </span>
          <h3 className="text-2xl md:text-3xl font-extrabold text-foreground mt-2 mb-4">
            Metode Implementasi Terencana
          </h3>
          <p className="text-foreground/70 font-normal leading-relaxed max-w-4xl">
            Ganti sistem bukan berarti memulai dari nol. Kami mendampingi mulai dari audit
            sistem lama, validasi &amp; migrasi data terukur, UAT bersama unit, pelatihan per
            profesi, cutover aman, hingga <strong>Hypercare</strong> pasca go-live.
          </p>
        </div>
      </div>
    </section>
  );
}
