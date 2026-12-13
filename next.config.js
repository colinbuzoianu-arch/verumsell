/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async redirects() {
    // Custos was renamed to Mandate (Dec 2026); keep old links working.
    return [{ source: "/work/custos", destination: "/work/mandate", permanent: true }];
  },
  images: {
    remotePatterns: [],
  },
};

module.exports = nextConfig;
