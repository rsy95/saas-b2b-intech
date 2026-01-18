import type { NextConfig } from "next";

/**
 * GitHub Pages deployment notes:
 * - Repo sites are served from /<repo>/, so we set basePath/assetPrefix in CI.
 * - Set NEXT_PUBLIC_BASE_PATH to `/<repo>` in GitHub Actions, or leave blank for local dev.
 */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath,
  assetPrefix: basePath,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
