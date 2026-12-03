"use client";

import { useLeadForm } from "./LeadCapture";

export default function Footer() {
  const { openLeadForm } = useLeadForm();

  return (
    <footer className="relative overflow-hidden" style={{ backgroundColor: '#0b0f19', color: '#f3f4f6' }}>
      {/* Decorative Glow */}
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] rounded-full mix-blend-screen filter blur-[150px] opacity-40 pointer-events-none" style={{ backgroundColor: 'rgba(59,130,246,0.15)' }}></div>

      <div className="w-full px-6 lg:px-12 xl:px-16 py-20 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-8 mb-16">
          {/* Company Info */}
          <div className="md:col-span-12 lg:col-span-5 pr-0 lg:pr-12">
            <div className="flex items-center space-x-3 mb-6">
              <div className="relative w-10 h-10 flex items-center justify-center bg-white/80 rounded-xl p-1 shadow-sm border border-border/50">
                <img 
                  src="/logo%20dk.png" 
                  alt="SIMRS.ID Logo" 
                  className="w-full h-full object-contain"
                />
              </div>
              <span className="text-2xl font-extrabold text-white tracking-tight">
                SIMRS<span className="text-accent">.ID</span>
              </span>
            </div>
            <p className="leading-relaxed mb-8 max-w-md font-light text-base" style={{ color: 'rgba(255,255,255,0.6)' }}>
              Menghubungkan Pelayanan, Menguatkan Manajemen, Memajukan Kesehatan. Satu Sistem untuk Semua — Mudah, Efisien, Lengkap, dan Sesuai Regulasi Kesehatan Indonesia.
            </p>
            <div className="flex space-x-4">
              <button
                type="button"
                onClick={() => openLeadForm("Footer Social Icon")}
                aria-label="Chat WhatsApp"
                className="w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 border hover:bg-primary hover:border-primary group"
                style={{ backgroundColor: 'rgba(255,255,255,0.05)', borderColor: 'rgba(255,255,255,0.1)' }}
              >
                <svg className="w-5 h-5 group-hover:text-white transition-colors fill-current" style={{ color: 'rgba(255,255,255,0.6)' }} viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg">
                  <path d="M13.601 2.326A7.85 7.85 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c0 1.399.366 2.76 1.057 3.965L0 16l4.204-1.102a7.9 7.9 0 0 0 3.79.965h.004c4.368 0 7.926-3.558 7.93-7.93A7.9 7.9 0 0 0 13.6 2.326zM7.994 14.521a6.6 6.6 0 0 1-3.356-.92l-.24-.144-2.494.654.666-2.433-.156-.251a6.56 6.56 0 0 1-1.007-3.505c0-3.626 2.957-6.584 6.591-6.584a6.56 6.56 0 0 1 4.66 1.931 6.56 6.56 0 0 1 1.928 4.66c-.004 3.639-2.961 6.592-6.592 6.592m3.615-4.934c-.197-.099-1.17-.578-1.353-.646-.182-.065-.315-.099-.445.099-.133.197-.513.646-.627.775-.114.133-.232.148-.43.05-.197-.1-.836-.308-1.592-.985-.59-.525-.985-1.175-1.103-1.372-.114-.198-.011-.304.088-.403.087-.088.197-.232.296-.346.1-.114.133-.198.198-.33.065-.134.034-.248-.015-.347-.05-.099-.445-1.076-.612-1.47-.16-.389-.323-.335-.445-.34-.114-.007-.247-.007-.38-.007a.73.73 0 0 0-.529.247c-.182.198-.691.677-.691 1.654s.71 1.049.81 2.049c.098.133 1.394 2.132 3.383 2.992.47.205.84.326 1.129.418.475.152.904.129 1.246.08.38-.058 1.171-.48 1.338-.943.164-.464.164-.86.114-.943-.049-.084-.182-.133-.38-.232"></path>
                </svg>
              </button>
              <a
                href="https://instagram.com"
                aria-label="Instagram SIMRS.ID"
                className="w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 border hover:bg-accent hover:border-accent group"
                style={{ backgroundColor: 'rgba(255,255,255,0.05)', borderColor: 'rgba(255,255,255,0.1)' }}
              >
                <svg className="w-5 h-5 group-hover:text-white transition-colors" style={{ color: 'rgba(255,255,255,0.6)' }} fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-6 lg:col-span-3">
            <h3 className="text-lg font-bold mb-6 text-white tracking-wide">Produk &amp; Solusi</h3>
            <ul className="space-y-4">
              <li>
                <a href="#features" className="hover:text-primary hover:translate-x-1 inline-block transition-all duration-300 font-light text-sm" style={{ color: 'rgba(255,255,255,0.6)' }}>
                  24 Modul Pelayanan &amp; RME
                </a>
              </li>
              <li>
                <a href="#features" className="hover:text-primary hover:translate-x-1 inline-block transition-all duration-300 font-light text-sm" style={{ color: 'rgba(255,255,255,0.6)' }}>
                  Modul Back Office &amp; Dashboard Direksi
                </a>
              </li>
              <li>
                <a href="#integration" className="hover:text-primary hover:translate-x-1 inline-block transition-all duration-300 font-light text-sm" style={{ color: 'rgba(255,255,255,0.6)' }}>
                  Bridging BPJS &amp; SATUSEHAT HL7 FHIR
                </a>
              </li>
              <li>
                <a href="#pricing" className="hover:text-primary hover:translate-x-1 inline-block transition-all duration-300 font-light text-sm" style={{ color: 'rgba(255,255,255,0.6)' }}>
                  Paket Produk &amp; 4 Model Kerja Sama
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-primary hover:translate-x-1 inline-block transition-all duration-300 font-light text-sm" style={{ color: 'rgba(255,255,255,0.6)' }}>
                  FAQ
                </a>
              </li>
              <li>
                <a href="/whitelabel" className="hover:text-primary hover:translate-x-1 inline-block transition-all duration-300 font-light text-sm" style={{ color: 'rgba(255,255,255,0.6)' }}>
                  Layanan Whitelabel
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="md:col-span-6 lg:col-span-4">
            <h3 className="text-lg font-bold mb-6 text-white tracking-wide">Kontak &amp; Layanan</h3>
            <ul className="space-y-4 font-light text-sm" style={{ color: 'rgba(255,255,255,0.6)' }}>
              <li className="flex items-center group">
                <div className="w-8 h-8 rounded-full flex items-center justify-center mr-3 transition-colors shrink-0" style={{ backgroundColor: 'rgba(255,255,255,0.05)' }}>
                  <svg className="w-4 h-4 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <span>Indonesia</span>
              </li>
              <li className="flex items-center group">
                <div className="w-8 h-8 rounded-full flex items-center justify-center mr-3 transition-colors shrink-0" style={{ backgroundColor: 'rgba(255,255,255,0.05)' }}>
                  <svg className="w-4 h-4 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <a href="mailto:info@simrs.id" className="hover:text-primary transition-colors">info@simrs.id</a>
              </li>
              <li className="flex items-center group">
                <div className="w-8 h-8 rounded-full flex items-center justify-center mr-3 transition-colors shrink-0" style={{ backgroundColor: 'rgba(255,255,255,0.05)' }}>
                  <svg className="w-4 h-4 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.94.725l.548 2.2a1 1 0 01-.321.988l-1.305.98a10.582 10.582 0 004.872 4.872l.98-1.305a1 1 0 01.988-.321l2.2.548a1 1 0 01.725.94V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <button type="button" onClick={() => openLeadForm("Footer Kontak")} className="hover:text-primary transition-colors text-left">+62 852-8400-5300</button>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 mt-16" style={{ borderTop: '1px solid rgba(255,255,255,0.08)' }}>
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-xs font-light" style={{ color: 'rgba(255,255,255,0.4)' }}>
              © {new Date().getFullYear()} SIMRS.ID. All rights reserved.
            </p>
            <div className="text-xs font-light text-center md:text-right" style={{ color: 'rgba(255,255,255,0.4)' }}>
              Selaras PMK 24/2022 • PMK 6/2026 • SATUSEHAT Kemenkes • BPJS Kesehatan • UU PDP
            </div>
          </div>
        </div>
      </div>

      {/* Floating WhatsApp Widget */}
      <button
        type="button"
        onClick={() => openLeadForm("Floating WhatsApp Widget")}
        aria-label="Chat WhatsApp"
        className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 bg-green-500 rounded-full shadow-2xl hover:bg-green-600 transition-all duration-300 hover:scale-110 active:scale-95"
      >
        <svg className="w-7 h-7 text-white fill-current" viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg">
          <path d="M13.601 2.326A7.85 7.85 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c0 1.399.366 2.76 1.057 3.965L0 16l4.204-1.102a7.9 7.9 0 0 0 3.79.965h.004c4.368 0 7.926-3.558 7.93-7.93A7.9 7.9 0 0 0 13.6 2.326zM7.994 14.521a6.6 6.6 0 0 1-3.356-.92l-.24-.144-2.494.654.666-2.433-.156-.251a6.56 6.56 0 0 1-1.007-3.505c0-3.626 2.957-6.584 6.591-6.584a6.56 6.56 0 0 1 4.66 1.931 6.56 6.56 0 0 1 1.928 4.66c-.004 3.639-2.961 6.592-6.592 6.592m3.615-4.934c-.197-.099-1.17-.578-1.353-.646-.182-.065-.315-.099-.445.099-.133.197-.513.646-.627.775-.114.133-.232.148-.43.05-.197-.1-.836-.308-1.592-.985-.59-.525-.985-1.175-1.103-1.372-.114-.198-.011-.304.088-.403.087-.088.197-.232.296-.346.1-.114.133-.198.198-.33.065-.134.034-.248-.015-.347-.05-.099-.445-1.076-.612-1.47-.16-.389-.323-.335-.445-.34-.114-.007-.247-.007-.38-.007a.73.73 0 0 0-.529.247c-.182.198-.691.677-.691 1.654s.71 1.049.81 2.049c.098.133 1.394 2.132 3.383 2.992.47.205.84.326 1.129.418.475.152.904.129 1.246.08.38-.058 1.171-.48 1.338-.943.164-.464.164-.86.114-.943-.049-.084-.182-.133-.38-.232"></path>
        </svg>
      </button>
    </footer>
  );
}
