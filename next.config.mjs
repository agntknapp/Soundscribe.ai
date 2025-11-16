import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "standalone",
};

// Initialize Cloudflare bindings for local development (next dev)
// This allows accessing R2, KV, and other Cloudflare resources during development
if (process.env.NODE_ENV === "development") {
  await initOpenNextCloudflareForDev();
}

export default nextConfig;
