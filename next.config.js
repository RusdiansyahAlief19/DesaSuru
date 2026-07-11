/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    // Vercel Free tier: batasi domain gambar eksternal di sini kalau nanti pakai foto dari CMS/URL luar
    remotePatterns: [],
  },
};

module.exports = nextConfig;
