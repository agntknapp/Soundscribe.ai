/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "standalone",
  experimental: {
    turbopackUseSystemTlsCerts: true,
  },
};

export default nextConfig;