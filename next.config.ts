import type { NextConfig } from "next";

// GitHub Pages serves a repository's site from /<repo-name>/ unless it has a custom domain.
// The deploy workflow passes that prefix in; local builds and a custom domain use none.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
