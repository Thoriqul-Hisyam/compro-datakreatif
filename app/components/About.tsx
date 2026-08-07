import Image from "next/image";

export default function About() {
  const features = [
    {
      title: "Desain User Friendly",
      description: "Antarmuka yang bersih, mudah digunakan, dan intuitif bahkan bagi staf medis yang tidak berpengalaman dengan teknologi.",
      icon: (
        <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
    },
    {
      title: "Terintegrasi Penuh",
      description: "Sudah terhubung dengan BPJS Kesehatan dan bridging SatuSehat Kemenkes secara real-time dengan update regulasi gratis.",
      icon: (
        <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
        </svg>
      ),
    },
    {
      title: "Terdaftar Resmi",
      description: "Terdaftar resmi sebagai Penyelenggara Sistem Elektronik (PSE) di Kementerian Komunikasi dan Informatika (Kominfo).",
      icon: (
        <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      ),
    },
    {
      title: "Maintenance 24/7",
      description: "Dukungan teknis dan pemeliharaan server siaga 24 jam untuk memastikan operasional rumah sakit berjalan tanpa henti.",
      icon: (
        <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
        </svg>
      ),
    },
    {
      title: "Sangat Fleksibel",
      description: "Dapat dikustomisasi penuh sesuai dengan alur unik pelayanan rumah sakit Anda tanpa biaya tambahan yang membebani.",
      icon: (
        <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
        </svg>
      ),
    },
    {
      title: "Keamanan Standar ISO",
      description: "Telah tersertifikasi ISO 27001:2022 Keamanan Informasi untuk menjamin data rekam medis pasien terenkripsi aman.",
      icon: (
        <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
        </svg>
      ),
    },
  ];

  return (
    <section id="why-choose-us" className="py-24 bg-surface relative overflow-hidden">
      {/* Decorative Blob */}
      <div className="absolute top-1/2 -left-24 w-96 h-96 bg-primary/5 rounded-full mix-blend-multiply filter blur-3xl opacity-70"></div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8 z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
            <span className="text-sm font-bold tracking-wide text-primary uppercase">Mengapa Kami</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold text-foreground mb-6">
            Mengapa Anda Harus Memilih <span className="text-primary">SIMRS</span><span className="text-accent">.ID</span>?
          </h2>
          <p className="text-lg text-foreground/70 font-normal">
            Kami berkomitmen memberikan solusi digital kesehatan terbaik, andal, dan mematuhi regulasi nasional secara konsisten.
          </p>
        </div>

        {/* Features 3-Column Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="flex space-x-4 p-6 bg-surface-dim border border-border/60 rounded-2xl hover:border-primary/40 hover:shadow-lg transition-all duration-300">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0 text-primary">
                {feature.icon}
              </div>
              <div className="space-y-1">
                <h3 className="font-extrabold text-foreground text-lg leading-tight">{feature.title}</h3>
                <p className="text-sm text-foreground/60 leading-relaxed font-light">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Dynamic Highlight Card */}
        <div className="mt-16 bg-gradient-to-br from-primary to-accent rounded-3xl p-8 md:p-12 shadow-xl shadow-primary/10 relative overflow-hidden">
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-white via-transparent to-transparent"></div>
          
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4 text-center lg:text-left text-white">
              <h3 className="text-2xl md:text-3xl font-extrabold">Rumah Sakit Anda Siap Menuju Paperless?</h3>
              <p className="text-white/80 font-normal max-w-2xl text-sm md:text-base leading-relaxed">
                SIMRS.ID membantu rumah sakit Anda meninggalkan pencatatan manual dan beralih penuh ke sistem paperless, dengan skema lisensi fleksibel termasuk akses database penuh untuk kontrol mutlak atas data pelayanan.
              </p>
            </div>
            <div className="lg:col-span-4 flex justify-center lg:justify-end">
              <a href="#contact" className="px-8 py-4 bg-white text-primary hover:text-accent font-extrabold rounded-full shadow-lg transition-all duration-300 hover:scale-105">
                Konsultasikan Sekarang
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
