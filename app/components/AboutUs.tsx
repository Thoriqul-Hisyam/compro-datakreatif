import Image from "next/image";
import { Scale, FileCheck2 } from "lucide-react";

const regulations = [
  {
    icon: Scale,
    title: "Kepatuhan Regulasi Dasar",
    description:
      "Telah sesuai dengan Peraturan Menteri Kesehatan No 82 tahun 2013 Tentang SIMRS. Memenuhi pasal 3 PMK no 82 th 2013, bahwa setiap Rumah Sakit WAJIB MENYELENGGARAKAN SIM-RS.",
  },
  {
    icon: FileCheck2,
    title: "Mandatori RME & Kemenkes",
    description:
      "Diatur dalam PMK no 24 tahun 2022, Rumah Sakit wajib menerapkan RME (Rekam Medis Elektronik) yang terintegrasi penuh dengan Kemenkes (platform Satu Sehat). SIMRS.ID sudah 100% mendukung kebijakan ini.",
  },
];

export default function AboutUs() {
  return (
    <section id="about" className="py-24 bg-background relative overflow-hidden">
      {/* Decorative Blob */}
      <div className="absolute top-1/3 -right-24 w-96 h-96 bg-accent/5 rounded-full mix-blend-multiply filter blur-3xl opacity-70"></div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8 z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Column - Content */}
          <div className="space-y-8">
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-primary/10 border border-primary/20">
              <span className="text-sm font-bold tracking-wide text-primary uppercase">
                Tentang Kami
              </span>
            </div>

            <h2 className="text-4xl md:text-5xl font-extrabold text-foreground tracking-tight leading-tight">
              Mengenal <span className="text-primary">SIMRS</span>
              <span className="text-accent">.ID</span>
            </h2>

            <p className="text-lg text-foreground/70 leading-relaxed font-normal">
              Software manajemen rumah sakit yang sudah terbukti digunakan di
              banyak rumah sakit sejak tahun 2014. Dibuat untuk memudahkan
              pencatatan data pasien dari pendaftaran hingga kontrol kembali.
            </p>

            {/* Regulation Cards */}
            <div className="space-y-5 pt-2">
              {regulations.map(({ icon: Icon, title, description }) => (
                <div
                  key={title}
                  className="flex gap-4 p-6 bg-surface-dim border border-border/60 rounded-2xl hover:border-primary/40 hover:shadow-lg transition-all duration-300"
                >
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0 text-primary">
                    <Icon className="w-6 h-6" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="font-extrabold text-foreground text-lg leading-tight">
                      {title}
                    </h3>
                    <p className="text-sm text-foreground/60 leading-relaxed font-light">
                      {description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column - Visual */}
          <div className="relative h-[420px] lg:h-[480px] w-full">
            <div className="absolute inset-0 rounded-[2.5rem] overflow-hidden border-4 border-surface shadow-2xl shadow-primary/10">
              <Image
                src="/about_team.png"
                alt="Tim SIMRS.ID"
                fill
                sizes="(min-width: 1024px) 576px, 100vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent"></div>
            </div>

            <div className="absolute -bottom-5 -left-4 bg-surface/95 backdrop-blur-xl p-5 rounded-3xl shadow-xl shadow-black/5 border border-white/40 flex items-center gap-4">
              <div className="pr-4 border-r border-border/60">
                <div className="text-2xl font-extrabold text-primary leading-none whitespace-nowrap">
                  Sejak 2014
                </div>
                <div className="text-[10px] font-semibold text-foreground/60 uppercase tracking-wider mt-1 whitespace-nowrap">
                  Dipercaya Faskes Indonesia
                </div>
              </div>
              <span className="px-3 py-1 rounded-full bg-accent/10 border border-accent/20 text-[10px] font-bold text-accent whitespace-nowrap">
                PMK Compliant
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
