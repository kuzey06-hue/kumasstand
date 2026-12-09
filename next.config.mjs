/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "kumasstand.com" }],
        destination: "https://www.kumasstand.com/:path*",
        permanent: true
      }
    ];
  }
};

export default nextConfig;
