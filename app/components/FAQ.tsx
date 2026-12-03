"use client";

import { useState } from "react";

interface FAQItem {
  question: string;
  answer: string;
}

const faqs: FAQItem[] = [
  {
    question: "Apa perbedaan SIMRS.ID dibandingkan software rumah sakit biasa?",
    answer:
      "SIMRS.ID tidak sekadar menjual modul aplikasi terpisah. Kami menawarkan solusi operasional terintegrasi yang menghubungkan 24 modul pelayanan medis hingga back office (keuangan, HRIS, aset, dashboard direksi), disertai pendekatan Full Customization berbasis assessment, pilihan 4 model kerja sama, serta pendampingan implementasi dan Customer Success jangka panjang.",
  },
  {
    question: "Bagaimana kesiapan SIMRS.ID terhadap regulasi RME, SATUSEHAT, dan UU PDP?",
    answer:
      "SIMRS.ID dikembangkan untuk mendukung penerapan Rekam Medis Elektronik sesuai Permenkes No. 24 Tahun 2022, standar interoperabilitas SATUSEHAT (HL7 FHIR), ketentuan terbaru Permenkes No. 6 Tahun 2026 tentang Rumah Sakit, serta tata kelola keamanan data sesuai UU PDP No. 27 Tahun 2022 (hak akses berbasis peran, audit trail, dan backup). Pada tahap demo & assessment, kami menunjukkan status integrasi dan bukti pengiriman data secara transparan.",
  },
  {
    question: "Kami sudah memakai SIMRS lama. Apakah migrasi data aman dan tidak mengganggu pelayanan?",
    answer:
      "Kami memahami kekhawatiran pergantian sistem. Sebelum migrasi, tim kami melakukan pemeriksaan kualitas & struktur data lama, menyepakati ruang lingkup data yang dimigrasikan, melakukan uji migrasi & rekonsiliasi, pelatihan per profesi, simulasi UAT, serta menetapkan rencana cutover dan prosedur downtime agar pelayanan rumah sakit tetap berjalan lancar.",
  },
  {
    question: "Apakah SIMRS.ID dapat dikustomisasi sesuai alur kerja unik rumah sakit kami?",
    answer:
      "Ya. Full Customization merupakan keunggulan utama SIMRS.ID. Penyesuaian formulir, alur pelayanan, workflow persetujuan, tarif, hingga format laporan dipetakan secara transparan melalui tahap assessment — membedakan konfigurasi standar, penyesuaian minor, maupun pengembangan khusus sesuai paket dan kontrak.",
  },
  {
    question: "Bagaimana peran AI di SIMRS.ID dan apakah AI menjamin klaim BPJS pasti lolos?",
    answer:
      "AI di SIMRS.ID diposisikan sebagai asisten profesional — misalnya membantu memeriksa kelengkapan dokumen klaim, mendeteksi ketidaksesuaian data, atau menganalisis tren stok & kunjungan. Keputusan medis, verifikasi akhir, dan pengesahan klaim tetap berada pada tenaga kesehatan dan petugas berwenang rumah sakit.",
  },
  {
    question: "Apakah tersedia opsi Source Code, KSO, dan layanan Whitelabel?",
    answer:
      "Tersedia. Kami menyediakan 4 skema kerja sama: OTC (One Time Charge), KSO Source Code (hak akses & kewajiban diatur tertulis dalam kontrak), KSO Sewa/Berlangganan, dan Fee for Service. Kami juga melayani kemitraan Whitelabel SIMRS bagi mitra bisnis kesehatan yang ingin menghadirkan solusi dengan identitas brand sendiri.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-24 bg-surface relative overflow-hidden border-t border-border/50">
      {/* Background blobs for premium look */}
      <div className="absolute top-1/3 right-0 w-[400px] h-[400px] bg-accent/5 rounded-full filter blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-10 left-10 w-[300px] h-[300px] bg-primary/5 rounded-full filter blur-[80px] pointer-events-none"></div>

      <div className="w-full px-6 lg:px-12 xl:px-16 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
            <span className="text-sm font-bold text-primary tracking-wide uppercase">FAQ &amp; Informasi</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold text-foreground mb-6">
            Pertanyaan yang Sering Diajukan
          </h2>
          <p className="text-lg text-foreground/70 font-light max-w-2xl mx-auto">
            Jawaban transparan seputar ekosistem produk, migrasi dari SIMRS lama, regulasi,
            kustomisasi, hingga skema kerja sama.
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
