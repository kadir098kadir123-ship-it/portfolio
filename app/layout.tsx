import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

/* ─── JSON'dan veri çekiyoruz (metadata için) ─── */
import data from "@/data.json";

/**
 * Inter — Google'ın modern, temiz sans-serif fontu.
 * Apple'ın San Francisco fontuna çok benzer bir his verir.
 * "latin" ve "latin-ext" alt kümeleri Türkçe karakterleri de kapsar.
 */
const inter = Inter({
  subsets: ["latin", "latin-ext"],
  variable: "--font-geist-sans",
});

/**
 * Sayfa başlığı ve açıklaması — SEO için önemli.
 * Bu değerler data.json'dan okunuyor.
 */
export const metadata: Metadata = {
  title: `${data.name} ${data.surname} — ${data.title}`,
  description: data.about.slice(0, 160),
};

/**
 * RootLayout — Tüm sayfaları saran kök bileşen.
 * Font sınıfları burada <html> etiketine ekleniyor.
 */
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
