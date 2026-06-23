export default function Banner() {
  return (
    <div id="banner" className="relative py-12 overflow-hidden bg-gradient-to-r from-primary via-primary-dark to-accent">
      {/* Decorative Circles */}
      <div className="absolute top-1/2 -left-10 -translate-y-1/2 w-40 h-40 bg-white/10 rounded-full blur-xl"></div>
      <div className="absolute top-1/2 -right-10 -translate-y-1/2 w-40 h-40 bg-white/10 rounded-full blur-xl"></div>
      
      <div className="relative max-w-7xl mx-auto px-6 lg:px-8 text-center">
        <h2 className="text-xl md:text-2xl lg:text-3xl font-extrabold text-white tracking-wide leading-relaxed">
          Aplikasi Elektronik Rekam Medis (EMR) & SIMRS #1 di Indonesia
        </h2>
        <p className="mt-2 text-white/80 text-sm md:text-base font-medium">
          Didesain Sesuai Akreditasi Nasional Kemenkes RI & HL7 FHIR
        </p>
      </div>
    </div>
  );
}
