import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static HTML/CSS/JS in `out/`, deployable to any host (Vercel, S3 + CloudFront, Pages...).
  output: "export",
  // Emit /cv/index.html so plain static hosts resolve clean URLs without rewrites.
  trailingSlash: true,
};

export default nextConfig;
