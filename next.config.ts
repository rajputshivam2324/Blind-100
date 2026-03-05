import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Cloudflare Pages static output
  output: 'standalone',

  // Disable image optimization for Cloudflare
  images: {
    unoptimized: true,
  },

  // Empty turbopack config to avoid conflicts
  turbopack: {},
};

export default nextConfig;
