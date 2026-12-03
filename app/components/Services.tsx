"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";

const pelayananModules = [
  { category: "Front Office", title: "1. Pendaftaran & 2. Antrean", desc: "Identitas pasien, registrasi cepat, penjamin, nomor antrean otomatis, dan pemanggilan loket terpadu." },
  { category: "Pelayanan Medis", title: "3. Rawat Jalan & 4. IGD", desc: "Triase darurat, asesmen, pemeriksaan, diagnosis, tindakan, e-resep, dan observasi langsung masuk RME." },
  { category: "Pelayanan Medis", title: "5. Rawat Inap & 6. VK/Persalinan", desc: "Admisi, bed management, visite dokter, asuhan keperawatan, mutasi kamar, hingga dokumentasi ibu & bayi." },
  { category: "Penunjang Medis", title: "7. Laboratorium & 8. Radiologi", desc: "Order langsung dari poli/bangsal, validasi hasil klinis/PA/Mikro & laporan radiologi langsung terbaca di RME." },
  { category: "Pelayanan Intensif", title: "9. ICU & 10. OK / IBS", desc: "Monitoring intensif, penjadwalan kamar bedah, persiapan operasi, catatan tindakan, hingga laporan operasi." },
  { category: "Layanan Khusus", title: "11. Rehab Medik & 12. Hemodialisa", desc: "Penjadwalan terapi, asesmen rehabilitasi, catatan terapi hemodialisa, dan evaluasi berkala pasien." },
  { category: "Penunjang Klinis", title: "13. Gizi & 14. Bank Darah", desc: "Asesmen gizi, pengaturan diet pasien rawat inap, distribusi makanan, serta kendali stok & permintaan darah." },
  { category: "Logistik Medis", title: "15. Farmasi (Gudang & Depo)", desc: "E-resep, dispensing, stok real-time, mutasi depo, FIFO/FEFO, dan peringatan tanggal kedaluwarsa obat." },
  { category: "Layanan Tambahan", title: "16. MCU, 17. Ambulans & 18. Jenazah", desc: "Pengelolaan paket Medical Check-Up, jadwal armada ambulans, dan administrasi layanan kamar jenazah." },
  { category: "Proteksi Pendapatan", title: "19. Billing / Kasir & 20. BPJS/Penjamin", desc: "Tagihan terbentuk otomatis dari setiap tindakan unit, mencegah kebocoran billing, dan mendukung administrasi klaim.", highlight: true },
  { category: "Inti Klinis & Mutu", title: "21. Rekam Medis Elektronik & 22. PPI/Audit", desc: "Dokumentasi klinis terstruktur sesuai standar HL7 FHIR serta pemantauan mutu & PPI sesuai konfigurasi RS.", highlight: true },
  { category: "Fondasi & Analitik", title: "23. Master Data & 24. Pelaporan", desc: "Pengelolaan tarif, dokter, poli, obat, penjamin terpusat serta laporan operasional harian hingga bulanan." },
];

const backOfficeModules = [
  { title: "Keuangan & Akuntansi", desc: "Buku kas/bank, jurnal otomatis, buku besar, neraca, laba rugi, arus kas, piutang-utang, anggaran, hingga analisis biaya operasional." },
  { title: "Jasa Dokter & Pelayanan", desc: "Pengaturan komponen jasa tindakan & resep secara transparan, rekap otomatis per dokter, periode pembayaran, dan rekonsiliasi." },
  { title: "Purchasing / IPBBJ", desc: "Permintaan pembelian, alur persetujuan, pemilihan vendor, PO, penerimaan barang, hingga pencocokan dokumen pengadaan." },
  { title: "Gudang & Persediaan", desc: "Stok masuk-keluar, mutasi antarunit, stok min/max, pelacakan batch & kedaluwarsa, kartu stok, serta stok opname." },
  { title: "Kepegawaian & HRIS", desc: "Master pegawai, jadwal & shift, absensi, cuti/izin, diklat, penilaian kinerja/KPI, hingga penggajian sesuai konfigurasi." },
  { title: "Manajemen Aset", desc: "Inventarisasi aset medis & non-medis, lokasi, penanggung jawab, riwayat perpindahan, kondisi aset, dan penyusutan." },
  { title: "CMMS & Pemeliharaan", desc: "Jadwal pemeliharaan preventif, laporan kerusakan, work order, penugasan teknisi, serta riwayat & biaya perbaikan alat." },
  { title: "Dashboard Eksekutif Direksi", desc: "Pantau kunjungan, pendapatan per unit, BOR, ALOS, TOI, BTO, status klaim, piutang, dan persediaan tanpa menunggu akhir bulan.", highlight: true },
];

const tabs = [
  { key: "pelayanan", label: "24 Modul Pelayanan Utama" },
  { key: "backoffice", label: "Back Office & Manajemen" },
];

export default function Services() {
  const [activeTab, setActiveTab] = useState("pelayanan");

  return (
    <section id="features" className="py-24 bg-surface-dim relative">
      <div className="w-full px-6 lg:px-12 xl:px-16">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
            <span className="text-sm font-bold text-primary tracking-wide uppercase">
              Ekosistem SIMRS.ID
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold text-foreground mb-6">
            Dari Pendaftaran hingga Laporan Direksi, Semua dalam Satu Ekosistem
          </h2>
          <p className="text-lg text-foreground/70 font-normal">
            Satu data pasien menjadi referensi lintas unit — mengurangi pencatatan
            ganda, menjaga akurasi billing, dan memberi visibilitas penuh bagi
            manajemen.
          </p>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {tabs.map((tab) => {
            const isActive = tab.key === activeTab;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => setActiveTab(tab.key)}
                className={`px-5 py-3 rounded-xl text-sm font-bold transition-all duration-300 border ${
                  isActive
                    ? "bg-primary text-white border-primary shadow-md shadow-primary/20"
                    : "bg-surface text-foreground/70 border-border hover:bg-surface-dim"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {activeTab === "pelayanan" && (
          <>
            <div className="mb-8 rounded-2xl bg-primary text-white p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-xl shadow-primary/10">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-white/80">
                  Satu Data Pasien, Lintas Unit
                </p>
                <h3 className="text-xl font-extrabold mt-1">
                  “Dari pendaftaran hingga pasien pulang, setiap tindakan tercatat sekali dan terhubung ke seluruh unit.”
                </h3>
              </div>
              <a
                href="#contact"
                className="shrink-0 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white text-primary hover:text-accent text-sm font-extrabold transition-colors"
              >
                Jadwalkan Demo Modul
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {pelayananModules.map((m) => (
                <div
                  key={m.title}
                  className={`group bg-surface rounded-2xl p-5 border transition-all duration-300 hover:shadow-xl hover:shadow-primary/5 ${
                    m.highlight ? "border-accent/40" : "border-border/80 hover:border-primary/50"
                  }`}
                >
                  <span
                    className={`text-[11px] font-bold uppercase tracking-wider ${
                      m.highlight ? "text-accent" : "text-primary"
                    }`}
                  >
                    {m.category}
                  </span>
                  <h3 className="font-extrabold text-foreground text-base mt-1">{m.title}</h3>
                  <p className="text-sm text-foreground/60 mt-1.5 leading-relaxed font-light">
                    {m.desc}
                  </p>
                </div>
              ))}
            </div>
            <p className="text-center text-xs text-foreground/50 mt-6">
              *Nama, jumlah, dan batas modul disesuaikan dengan katalog versi produk, hasil
              assessment, serta konfigurasi kontrak.
            </p>
          </>
        )}

        {activeTab === "backoffice" && (
          <>
            <div className="mb-8 rounded-2xl bg-primary text-white p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-xl shadow-primary/10">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-white/80">
                  Kendali Bisnis Rumah Sakit
                </p>
                <h3 className="text-xl font-extrabold mt-1">
                  “Rumah sakit tidak cukup hanya mampu melayani pasien. Rumah sakit juga
                  harus mampu mengelola bisnisnya.”
                </h3>
              </div>
              <a
                href="#contact"
                className="shrink-0 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white text-primary hover:text-accent text-sm font-extrabold transition-colors"
              >
                Diskusi Back Office
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {backOfficeModules.map((m) => (
                <div
                  key={m.title}
                  className={`rounded-2xl p-6 border shadow-sm transition-all duration-300 hover:shadow-lg ${
                    m.highlight
                      ? "bg-surface border-primary/40"
                      : "bg-surface border-border/80"
                  }`}
                >
                  <h3 className="font-extrabold text-foreground text-base">{m.title}</h3>
                  <p className="text-sm text-foreground/60 mt-2 leading-relaxed font-light">
                    {m.desc}
                  </p>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
}
