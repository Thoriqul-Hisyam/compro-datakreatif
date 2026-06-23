import Image from "next/image";

export default function Integration() {
  const platforms = ["BPJS Kesehatan", "Kemenkes SatuSehat", "PACS", "LIS", "Bridging API"];
  
  return (
    <section id="integration" className="py-24 bg-surface relative overflow-hidden">
      {/* Decorative Blob */}
      <div className="absolute top-1/2 -right-24 w-96 h-96 bg-accent/5 rounded-full mix-blend-multiply filter blur-3xl opacity-75"></div>
      
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Column - Content */}
          <div className="space-y-8">
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-accent/10 border border-accent/20">
              <span className="text-sm font-bold text-accent tracking-wide uppercase">Konektivitas & Ekosistem</span>
            </div>
            
            <h2 className="text-4xl md:text-5xl font-black text-foreground tracking-tight leading-tight">
              <span className="text-primary">SIMRS.ID</span> Telah Terintegrasi Dengan Berbagai Platform
            </h2>
            
            {/* Badges */}
            <div className="flex flex-wrap gap-3">
              {platforms.map((plat) => (
                <div key={plat} className="flex items-center space-x-2 px-4 py-2 rounded-full bg-primary/5 border border-primary/20">
                  <svg className="w-4 h-4 text-accent" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span className="text-sm font-bold text-foreground/80">{plat}</span>
                </div>
              ))}
            </div>
            
            <p className="text-lg text-foreground/70 leading-relaxed font-normal">
              SIMRS.ID telah terintegrasi secara seamless dengan layanan BPJS Kesehatan (VClaim, PCare, Antrean Online) dan platform SatuSehat Kementerian Kesehatan RI. Hal ini memastikan kelancaran klaim medis, ketersediaan data secara nasional, serta kepatuhan penuh terhadap regulasi kesehatan terbaru di Indonesia.
            </p>
            
            {/* Logos Panel */}
            <div className="pt-6 border-t border-border">
              <p className="text-xs font-bold text-foreground/50 uppercase tracking-widest mb-4">Sertifikasi & Kepatuhan</p>
              <div className="flex flex-wrap items-center gap-6 opacity-85">
                <div className="px-4 py-2 bg-surface-dim border border-border rounded-xl text-xs font-bold text-foreground/70">BPJS Kesehatan</div>
                <div className="px-4 py-2 bg-surface-dim border border-border rounded-xl text-xs font-bold text-foreground/70">SatuSehat Kemenkes</div>
                <div className="px-4 py-2 bg-surface-dim border border-border rounded-xl text-xs font-bold text-foreground/70">PSE Kominfo</div>
                <div className="px-4 py-2 bg-surface-dim border border-border rounded-xl text-xs font-bold text-foreground/70">ISO 27001:2022</div>
                <div className="px-4 py-2 bg-surface-dim border border-border rounded-xl text-xs font-bold text-foreground/70">HL7 FHIR</div>
              </div>
            </div>
          </div>
          
          {/* Right Column - Illustration Mockup */}
          <div className="relative h-[450px] w-full bg-gradient-to-br from-primary/5 to-accent/5 rounded-[2.5rem] border-2 border-border/50 p-8 flex items-center justify-center">
            {/* Animated Connector Elements */}
            <div className="absolute inset-0 opacity-20 pointer-events-none">
              <svg className="w-full h-full" viewBox="0 0 100 100" fill="none" stroke="currentColor">
                <line x1="20" y1="20" x2="50" y2="50" strokeDasharray="4 4" strokeWidth="0.5" className="text-primary" />
                <line x1="80" y1="20" x2="50" y2="50" strokeDasharray="4 4" strokeWidth="0.5" className="text-primary" />
                <line x1="20" y1="80" x2="50" y2="50" strokeDasharray="4 4" strokeWidth="0.5" className="text-accent" />
                <line x1="80" y1="80" x2="50" y2="50" strokeDasharray="4 4" strokeWidth="0.5" className="text-accent" />
              </svg>
            </div>
            
            {/* Center App Badge */}
            <div className="relative z-10 flex flex-col items-center justify-center p-8 bg-surface rounded-3xl shadow-2xl border border-border max-w-[320px] text-center transform hover:scale-105 transition-transform duration-500">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-primary-light flex items-center justify-center text-white shadow-lg shadow-primary/20 mb-4">
                <svg className="w-9 h-9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  <path d="M12 8v8M8 12h8" />
                </svg>
              </div>
              <h4 className="text-xl font-extrabold text-foreground">SIMRS.ID Hub</h4>
              <p className="text-xs text-foreground/50 mt-1">Interoperabilitas & Keamanan Data</p>
              <div className="mt-4 px-3 py-1 bg-accent/10 border border-accent/20 rounded-full text-[10px] font-bold text-accent animate-pulse">
                Terhubung SatuSehat
              </div>
            </div>
            
            {/* Floating Integrations badges around the center */}
            <div className="absolute top-12 left-12 p-3 bg-surface rounded-2xl shadow-lg border border-border text-xs font-bold text-foreground/80 flex items-center space-x-2 animate-bounce">
              <span className="w-2.5 h-2.5 rounded-full bg-green-500"></span>
              <span>BPJS Kesehatan</span>
            </div>
            <div className="absolute top-16 right-12 p-3 bg-surface rounded-2xl shadow-lg border border-border text-xs font-bold text-foreground/80 flex items-center space-x-2">
              <span className="w-2.5 h-2.5 rounded-full bg-green-500 animate-ping"></span>
              <span>Kemenkes API</span>
            </div>
            <div className="absolute bottom-12 left-16 p-3 bg-surface rounded-2xl shadow-lg border border-border text-xs font-bold text-foreground/80 flex items-center space-x-2">
              <span className="w-2.5 h-2.5 rounded-full bg-primary"></span>
              <span>Laboratorium LIS</span>
            </div>
            <div className="absolute bottom-20 right-16 p-3 bg-surface rounded-2xl shadow-lg border border-border text-xs font-bold text-foreground/80 flex items-center space-x-2">
              <span className="w-2.5 h-2.5 rounded-full bg-accent"></span>
              <span>PACS / DICOM</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
