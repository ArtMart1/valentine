import type { NextConfig } from "next";
import path from "path";

const repoName = "valentine";
const isProd = process.env.NODE_ENV === "production";
const basePath = isProd ? `/${repoName}` : "";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  basePath,
  assetPrefix: basePath,
  outputFileTracingRoot: path.join(__dirname),
};

export default nextConfig;
