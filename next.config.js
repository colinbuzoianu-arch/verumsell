/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async redirects() {
    // Custos was briefly called Mandate (Dec 2026); keep those links working.
    return [{ source: "/work/mandate", destination: "/work/custos", permanent: true }];
  },
  images: {
    remotePatterns: [],
  },
};

module.exports = nextConfig;
