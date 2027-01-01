import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Old HTML tabs after a git switch ask Turbopack for chunk hashes that no
  // longer compile, which shows up as /_next/static/... 500s and a white page.
  experimental: {
    turbopackFileSystemCacheForDev: false,
  },
};

export default nextConfig;
