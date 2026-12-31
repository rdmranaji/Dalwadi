import type { NextConfig } from "next";

// GitHub Pages serves the site from /Dalwadi. Leave PAGES_BASE_PATH unset on the firm's own domain.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath: process.env.PAGES_BASE_PATH || "",
  images: { unoptimized: true },
};

export default nextConfig;
