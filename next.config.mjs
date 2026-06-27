/** @type {import('next').NextConfig} */
const nextConfig = {
  // 静的エクスポート（Vercel / GitHub Pages どちらでも公開可能）
  output: "export",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
