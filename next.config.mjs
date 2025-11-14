import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare/next-dev";

/** @type {import('next').NextConfig} */
const nextConfig = {};

// Initialize Cloudflare bindings for local development (next dev)
// This allows accessing R2, KV, and other Cloudflare resources during development
if (process.env.NODE_ENV === "development") {
  await initOpenNextCloudflareForDev();
}

export default nextConfig;
