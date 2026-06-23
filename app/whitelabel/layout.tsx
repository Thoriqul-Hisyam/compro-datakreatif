import type { Metadata } from "next";

export const metadata: Metadata = {
  metadataBase: new URL("https://simrs.id"),
  title: "Layanan Whitelabel SIMRS & EMR Terbaik - Brand Anda Sendiri",
  description:
    "Miliki produk Sistem Informasi Manajemen Rumah Sakit (SIMRS) & Elektronik Rekam Medis (EMR) dengan brand/merek Anda sendiri. Tanpa biaya setup awal, legalitas HAKI terjamin, siap jual untuk tender RS/Klinik.",
  keywords: [
    "whitelabel SIMRS",
    "whitelabel EMR",
    "whitelabel Rekam Medis Elektronik",
    "rebrand SIMRS",
    "reseller SIMRS",
    "kemitraan SIMRS",
    "partnership SIMRS",
    "bisnis IT kesehatan",
    "software SIMRS rebrand",
    "SIMRS.ID whitelabel",
  ],
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: "https://simrs.id/whitelabel",
    siteName: "SIMRS.ID",
    title: "Layanan Whitelabel SIMRS & EMR Terbaik - Brand Anda Sendiri | SIMRS.ID",
    description:
      "Akselerasi bisnis IT kesehatan Anda. Jual kembali software SIMRS & EMR bersertifikasi lengkap dengan merek Anda sendiri tanpa biaya riset pengembangan.",
    images: [
      {
        url: "/hero_simrs.png",
        width: 1200,
        height: 630,
        alt: "Layanan Whitelabel SIMRS.ID - Miliki SIMRS Dengan Brand Sendiri",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Whitelabel SIMRS & EMR - Merek Anda Sendiri | SIMRS.ID",
    description:
      "Jual kembali software SIMRS & EMR berkualitas dengan brand Anda. Tanpa setup awal, legalitas HAKI dibantu.",
    images: ["/hero_simrs.png"],
  },
  alternates: {
    canonical: "https://simrs.id/whitelabel",
  },
};

export default function WhitelabelLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <>{children}</>;
}
