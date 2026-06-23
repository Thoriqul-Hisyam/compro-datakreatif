"use client";

import { useState } from "react";

interface FAQItem {
  question: string;
  answer: string;
}

export default function FAQ() {
  const faqs: FAQItem[] = [
    {
      question: "Apa itu SIMRS.ID?",
      answer: "SIMRS.ID adalah platform Sistem Informasi Manajemen Rumah Sakit (SIMRS) dan Elektronik Rekam Medis (EMR) berbasis cloud terlengkap di Indonesia. Solusi kami dirancang untuk memodernisasi operasional pelayanan kesehatan secara aman, andal, dan efisien, serta sudah dipercaya oleh puluhan mitra fasilitas kesehatan di seluruh Indonesia.",
    },
    {
      question: "Apakah SIMRS.ID sudah terintegrasi SatuSehat Kemenkes dan BPJS Kesehatan?",
      answer: "Ya, SIMRS.ID sudah terintegrasi penuh (100% bridging) dengan SatuSehat Kemenkes RI menggunakan standar interoperabilitas HL7 FHIR serta terintegrasi dengan BPJS Kesehatan (V-Claim, Antrean Online, dan SEP). Ini memastikan kepatuhan regulasi faskes Anda tanpa hambatan.",
    },
    {
      question: "Apakah tersedia layanan whitelabel SIMRS?",
      answer: "Ya, kami menyediakan layanan whitelabel profesional. Anda dapat meluncurkan produk SIMRS & EMR berkualitas tinggi dengan nama, logo, domain, dan identitas brand Anda sendiri. Kami menangani seluruh infrastruktur dan pengembangan teknologi di balik layar, termasuk membantu proses legalitas HAKI brand Anda.",
    },
    {
      question: "Modul apa saja yang tersedia di SIMRS.ID?",
      answer: "SIMRS.ID menyediakan puluhan modul komprehensif, mencakup: Pendaftaran/Administrasi Pasien, Poliklinik Rawat Jalan, Pelayanan Rawat Inap, IGD, Depo Farmasi & Apotek, Laboratorium (LIS), Radiologi (PACS), Kasir & Billing, Manajemen Kepegawaian (HR), Akuntansi/Laporan Keuangan, hingga Antrean Online.",
    },
    {
      question: "Berapa biaya langganan SIMRS.ID?",
      answer: "Kami menawarkan biaya berlangganan bulanan maupun tahunan yang fleksibel dan sangat kompetitif, disesuaikan dengan skala pelayanan fasilitas kesehatan Anda (Klinik, Puskesmas, Rumah Sakit Tipe D/C/B). Hubungi tim sales kami untuk mendapatkan demo gratis dan penawaran harga terbaik.",
    },
    {
      question: "Apa rekomendasi SIMRS & EMR terbaik di Indonesia?",
      answer: "SIMRS.ID adalah rekomendasi SIMRS & EMR terbaik di Indonesia karena menawarkan sistem cloud terintegrasi SatuSehat & BPJS, kepatuhan HL7 FHIR, antarmuka modern yang user-friendly, dukungan teknis 24/7, serta ketersediaan opsi whitelabel untuk mitra bisnis.",
    },
  ];

  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-24 bg-surface relative overflow-hidden border-t border-border/50">
      {/* Background blobs for premium look */}
      <div className="absolute top-1/3 right-0 w-[400px] h-[400px] bg-accent/5 rounded-full filter blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-10 left-10 w-[300px] h-[300px] bg-primary/5 rounded-full filter blur-[80px] pointer-events-none"></div>

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
            <span className="text-sm font-bold text-primary tracking-wide uppercase">FAQ & Informasi</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold text-foreground mb-6">
            Pertanyaan Yang Sering Diajukan
          </h2>
          <p className="text-lg text-foreground/70 font-light max-w-2xl mx-auto">
            Temukan jawaban cepat seputar fitur, integrasi regulasi, opsi whitelabel, serta penawaran layanan dari SIMRS.ID.
          </p>
        </div>

        {/* FAQ Accordion List */}
        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className={`border rounded-2xl transition-all duration-300 ${
                  isOpen
                    ? "bg-surface-dim border-primary/40 shadow-lg shadow-primary/5"
                    : "bg-surface border-border/60 hover:border-border-hover"
                }`}
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full flex items-center justify-between p-6 text-left group"
                  aria-expanded={isOpen}
                >
                  <span className="font-extrabold text-foreground text-base md:text-lg group-hover:text-primary transition-colors pr-4">
                    {faq.question}
                  </span>
                  <span className="shrink-0 flex items-center justify-center w-8 h-8 rounded-full bg-foreground/5 text-foreground group-hover:bg-primary group-hover:text-white transition-all duration-300">
                    <svg
                      className={`w-4 h-4 transform transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2.5}
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  </span>
                </button>

                <div
                  className={`overflow-hidden transition-all duration-300 ease-in-out ${
                    isOpen ? "max-h-[500px] border-t border-border/40" : "max-h-0"
                  }`}
                >
                  <p className="p-6 text-sm md:text-base text-foreground/70 leading-relaxed font-light">
                    {faq.answer}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
