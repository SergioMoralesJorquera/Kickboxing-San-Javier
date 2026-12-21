import type { NextConfig } from "next";

const pages = process.env.GITHUB_PAGES === "true";

const nextConfig: NextConfig = {
  ...(pages && {
    output: "export",
    basePath: process.env.NEXT_PUBLIC_BASE_PATH || "",
    images: { unoptimized: true },
    trailingSlash: true,
  }),
  // Keep the mobile footer links usable in the local preview.
  devIndicators: false,
  experimental: {
    // Avoid stale responsive styles between development sessions.
    turbopackFileSystemCacheForDev: false,
  },
};

export default nextConfig;
