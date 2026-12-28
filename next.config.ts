import type { NextConfig } from "next";

// Statyczny eksport: katalog out/ wgrywa się na zwykły hosting (dziś SeoHost).
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  reactStrictMode: true,
};

export default nextConfig;
