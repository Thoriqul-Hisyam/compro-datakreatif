export default function Testimonials() {
  const testimonials = [
    {
      name: "dr. H. Ahmad Fauzi, M.Kes",
      position: "Direktur RSUD",
      content:
        "Implementasi SIMRS.ID sangat mempermudah alur pelayanan rumah sakit kami. Integrasi BPJS Kesehatan VClaim dan SatuSehat Kemenkes berjalan lancar tanpa kendala berarti.",
      rating: 5,
    },
    {
      name: "Siti Rahmawati, A.Md.PK",
      position: "Kepala Instalasi Rekam Medis",
      content:
        "Fitur E-Rekam Medis (EMR) dari SIMRS.ID sangat intuitif dan mudah dipelajari oleh dokter maupun perawat. Proses akreditasi rumah sakit kami kemarin sangat terbantu oleh sistem ini.",
      rating: 5,
    },
    {
      name: "dr. Hendra Wijaya, Sp.PD",
      position: "Ketua Komite Medik",
      content:
        "Sistem e-prescribing dan SOAP digital sangat efisien. Dokter spesialis bisa meresepkan obat langsung dari poli dan terintegrasi otomatis ke depo farmasi tanpa antrean fisik.",
      rating: 5,
    },
  ];

  return (
    <section className="py-24 bg-surface">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
            <span className="text-sm font-bold tracking-wide text-primary uppercase">Testimoni Pengguna</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold text-foreground mb-6">
            Apa Kata Mereka Tentang Kami
          </h2>
          <p className="text-lg text-foreground/70 font-normal">
            Kepercayaan dari para direktur, dokter, dan staf administrasi faskes di seluruh Indonesia.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-surface border border-border/60 rounded-3xl p-8 hover:border-primary/40 hover:shadow-2xl hover:shadow-primary/5 transition-all duration-300 flex flex-col"
            >
              {/* Quote Icon */}
              <div className="mb-6">
                <svg
                  className="w-10 h-10 text-primary opacity-30"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                </svg>
              </div>

              {/* Content */}
              <p className="text-foreground/80 leading-relaxed mb-6 italic flex-grow font-normal">
                "{testimonial.content}"
              </p>

              {/* Rating */}
              <div className="flex mb-6">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <svg
                    key={i}
                    className="w-5 h-5 text-yellow-500 drop-shadow-sm"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>

              {/* Author */}
              <div className="flex items-center pt-6 border-t border-border/40">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-lg border border-primary/20">
                  {testimonial.name.charAt(0)}
                </div>
                <div className="ml-4">
                  <div className="font-bold text-foreground">
                    {testimonial.name}
                  </div>
                  <div className="text-sm text-foreground/60 font-medium">
                    {testimonial.position}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
