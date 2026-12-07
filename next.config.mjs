/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Images are already compressed to WebP at build time, so serve them as-is
  // and skip the Vercel image optimizer.
  images: { unoptimized: true },
  async redirects() {
    return [{ source: "/works", destination: "/work", permanent: true }];
  },
};

export default nextConfig;
