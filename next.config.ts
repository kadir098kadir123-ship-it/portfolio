import type { NextConfig } from "next";

/**
 * Next.js Yapılandırması
 *
 * 📌 Harici görseller kullanabilmek için "images.remotePatterns"
 * alanına izin verilen alan adlarını eklemeniz gerekir.
 * Öğrenciler kendi görsellerini kullanırken burayı güncellemelidir.
 */
const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**",
      },
    ],
  },
};

export default nextConfig;
