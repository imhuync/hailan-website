import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Keep generated output out of OneDrive's stale `.next` cache.
  distDir: "build",
  turbopack: { root: process.cwd() },
  images: { remotePatterns: [{ protocol: "https", hostname: "*.supabase.co" }] },
};

export default nextConfig;
