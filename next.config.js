/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "kopicenter-gorlovka\\.ru" }],
        destination: "https://www.kopicenter-gorlovka.ru/:path*",
        permanent: true,
      },
      {
        source: "/og-image.png",
        destination: "/preview/home",
        permanent: true,
      },
    ];
  },
};

module.exports = nextConfig;
