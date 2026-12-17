import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    serverActions: {
      // Default Next.js 1MB — terlalu kecil untuk foto absensi resolusi tinggi
      // dan lampiran PDF. Harus >= MAX_SIZE di `lib/storage.ts` (5MB) plus
      // ruang untuk field lain di FormData.
      bodySizeLimit: "6mb",
    },
  },
  images: {
    // `/_next/image` dilewati proxy.ts (matcher `_next`), jadi endpoint ini
    // publik tanpa login: daftar host inilah satu-satunya pembatas apa yang
    // boleh diambil & diproses server. Jangan kembalikan `hostname: "**"`.
    // Isinya hanya gambar carousel halaman login (`AuthCarousel`); avatar
    // memakai `unoptimized` sehingga tidak lewat optimizer.
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "plus.unsplash.com" },
      { protocol: "https", hostname: "encrypted-tbn0.gstatic.com" },
    ],
  },
};

export default nextConfig;
