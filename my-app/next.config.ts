import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Production optimizations for Vercel deployment
  output: 'standalone',
  serverExternalPackages: ['@ai-sdk/google'],
  // Ensure proper API route handling
  poweredByHeader: false,
};

export default nextConfig;
