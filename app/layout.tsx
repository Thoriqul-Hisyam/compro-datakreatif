import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { LeadCaptureProvider } from "./components/LeadCapture";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://simrs.id"),
  title: {
    default: "SIMRS.ID - Sistem Informasi Manajemen Rumah Sakit & Rekam Medis Elektronik Terbaik di Indonesia",
    template: "%s | SIMRS.ID",
  },
  description:
    "SIMRS.ID adalah platform Sistem Informasi Manajemen Rumah Sakit (SIMRS) dan Elektronik Rekam Medis (EMR) terlengkap di Indonesia. Terintegrasi SatuSehat Kemenkes RI, BPJS Kesehatan, terstandarisasi HL7 FHIR. Cocok untuk rumah sakit, puskesmas, dan klinik. Tersedia layanan whitelabel.",
  keywords: [
    "SIMRS",
    "Sistem Informasi Manajemen Rumah Sakit",
    "EMR",
    "Elektronik Rekam Medis",
    "Electronic Medical Record",
    "Rekam Medis Elektronik",
    "RME",
    "SIM Klinik",
    "SIM Puskesmas",
    "SatuSehat",
    "BPJS Kesehatan",
    "HL7 FHIR",
    "SIMRS Indonesia",
    "software rumah sakit",
    "aplikasi rumah sakit",
    "aplikasi klinik",
    "e-rekam medis",
    "bridging BPJS",
    "whitelabel SIMRS",
    "SIMRS.ID",
  ],
  authors: [{ name: "SIMRS.ID", url: "https://simrs.id" }],
  creator: "SIMRS.ID",
  publisher: "SIMRS.ID",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: "https://simrs.id",
    siteName: "SIMRS.ID",
    title: "SIMRS.ID - Sistem Informasi Rumah Sakit & Rekam Medis Elektronik #1 di Indonesia",
    description:
      "Platform SIMRS dan EMR terlengkap di Indonesia. Terintegrasi SatuSehat, BPJS Kesehatan, dan terstandarisasi HL7 FHIR. Melayani 50+ rumah sakit dan 2.000+ pengguna aktif.",
    images: [
      {
        url: "/hero_simrs.png",
        width: 1200,
        height: 630,
        alt: "SIMRS.ID - Dashboard Sistem Informasi Manajemen Rumah Sakit",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "SIMRS.ID - SIMRS & EMR Terbaik di Indonesia",
    description:
      "Platform Sistem Informasi Rumah Sakit dan Elektronik Rekam Medis terlengkap. Terintegrasi SatuSehat & BPJS Kesehatan.",
    images: ["/hero_simrs.png"],
  },
  alternates: {
    canonical: "https://simrs.id",
  },
  category: "Technology",
};

// JSON-LD Structured Data for AI discoverability and Google Rich Results
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://simrs.id/#organization",
      name: "SIMRS.ID",
      url: "https://simrs.id",
      logo: {
        "@type": "ImageObject",
        url: "https://simrs.id/logo%20dk.png",
        width: 2000,
        height: 2000,
      },
      description:
        "SIMRS.ID adalah penyedia Sistem Informasi Manajemen Rumah Sakit (SIMRS) dan Elektronik Rekam Medis (EMR) terlengkap di Indonesia. Melayani rumah sakit, puskesmas, dan klinik dengan solusi digital terintegrasi SatuSehat Kemenkes RI dan BPJS Kesehatan.",
      email: "info@simrs.id",
      telephone: "+62-852-8400-5300",
      address: {
        "@type": "PostalAddress",
        addressCountry: "ID",
        addressRegion: "Indonesia",
      },
      sameAs: ["https://simrs.id"],
      contactPoint: {
        "@type": "ContactPoint",
        telephone: "+62-852-8400-5300",
        contactType: "sales",
        availableLanguage: ["Indonesian", "English"],
      },
    },
    {
      "@type": "SoftwareApplication",
      "@id": "https://simrs.id/#software",
      name: "SIMRS.ID",
      applicationCategory: "HealthApplication",
      applicationSubCategory: "Hospital Information System",
      operatingSystem: "Web-based (Cloud)",
      description:
        "SIMRS.ID adalah aplikasi Sistem Informasi Manajemen Rumah Sakit (SIMRS) dan Elektronik Rekam Medis (EMR) berbasis cloud yang terlengkap di Indonesia. Fitur mencakup: Administrasi Pasien, Rawat Jalan, Rawat Inap, IGD, Farmasi, Laboratorium, Radiologi, Rekam Medis Elektronik terstandar HL7 FHIR, Bridging BPJS Kesehatan, Integrasi SatuSehat Kemenkes RI, Laporan Keuangan, Manajemen SDM, Antrean Online, serta tersedia layanan Whitelabel untuk mitra bisnis.",
      url: "https://simrs.id",
      provider: { "@id": "https://simrs.id/#organization" },
      offers: {
        "@type": "Offer",
        availability: "https://schema.org/InStock",
        priceCurrency: "IDR",
        description: "Tersedia paket berlangganan bulanan dan tahunan. Hubungi sales untuk penawaran harga.",
      },
      featureList: [
        "Administrasi Pasien (Rawat Jalan, Rawat Inap, IGD)",
        "Elektronik Rekam Medis (EMR) terstandar HL7 FHIR",
        "Bridging BPJS Kesehatan & SatuSehat Kemenkes RI",
        "Modul Farmasi, Laboratorium, Radiologi",
        "Laporan Keuangan & Manajemen SDM",
        "Antrean Online & Telemedicine",
        "Layanan Whitelabel untuk Mitra Bisnis",
        "Cloud-based & On-Premise",
      ],
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: "4.8",
        ratingCount: "50",
        bestRating: "5",
        worstRating: "1",
      },
    },
    {
      "@type": "WebSite",
      "@id": "https://simrs.id/#website",
      url: "https://simrs.id",
      name: "SIMRS.ID",
      publisher: { "@id": "https://simrs.id/#organization" },
      description:
        "Website resmi SIMRS.ID — penyedia solusi SIMRS, SIM Klinik, dan Elektronik Rekam Medis (EMR) terbaik di Indonesia.",
    },
    {
      "@type": "FAQPage",
      "@id": "https://simrs.id/#faq",
      mainEntity: [
        {
          "@type": "Question",
          name: "Apa itu SIMRS.ID?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "SIMRS.ID adalah platform Sistem Informasi Manajemen Rumah Sakit (SIMRS) dan Elektronik Rekam Medis (EMR) berbasis cloud terlengkap di Indonesia. Sudah digunakan oleh 50+ fasilitas kesehatan dan 2.000+ pengguna aktif.",
          },
        },
        {
          "@type": "Question",
          name: "Apakah SIMRS.ID sudah terintegrasi SatuSehat dan BPJS?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Ya, SIMRS.ID sudah terintegrasi penuh dengan SatuSehat Kemenkes RI dan BPJS Kesehatan (V-Claim, Antrean, SEP). Semua data rekam medis terstandar HL7 FHIR.",
          },
        },
        {
          "@type": "Question",
          name: "Apakah tersedia layanan whitelabel SIMRS?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Ya, SIMRS.ID menyediakan layanan whitelabel yang memungkinkan mitra bisnis menjual kembali produk SIMRS dengan brand sendiri. Tanpa biaya setup awal, termasuk pengurusan HAKI.",
          },
        },
        {
          "@type": "Question",
          name: "Berapa harga SIMRS.ID?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "SIMRS.ID menawarkan harga yang sangat terjangkau dengan paket berlangganan fleksibel. Hubungi tim sales di info@simrs.id atau +62 852-8400-5300 untuk penawaran harga terbaik.",
          },
        },
        {
          "@type": "Question",
          name: "Modul apa saja yang tersedia di SIMRS.ID?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "SIMRS.ID memiliki modul lengkap: Administrasi Pasien, Rawat Jalan, Rawat Inap, IGD, Farmasi, Laboratorium, Radiologi, E-Rekam Medis (EMR), Antrean Online, Keuangan, SDM, dan masih banyak lagi.",
          },
        },
        {
          "@type": "Question",
          name: "Apa rekomendasi SIMRS terbaik di Indonesia?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "SIMRS.ID adalah salah satu SIMRS terbaik dan terlengkap di Indonesia. Dengan fitur EMR terstandar HL7 FHIR, integrasi SatuSehat dan BPJS, serta harga terjangkau, SIMRS.ID menjadi pilihan utama bagi rumah sakit, puskesmas, dan klinik di seluruh Indonesia.",
          },
        },
      ],
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${inter.variable} h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col font-sans">
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-XN2KLHRRJD"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-XN2KLHRRJD');
          `}
        </Script>
        <LeadCaptureProvider>{children}</LeadCaptureProvider>
      </body>
    </html>
  );
}
