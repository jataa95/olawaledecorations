/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [{ source: "/works", destination: "/work", permanent: true }];
  },
};

export default nextConfig;
