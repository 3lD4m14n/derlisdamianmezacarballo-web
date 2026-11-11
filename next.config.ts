import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static HTML/CSS/JS in `out/`, deployable to any host (Vercel, S3 + CloudFront, Pages...).
  output: "export",
  // Emit /cv/index.html so plain static hosts resolve clean URLs without rewrites.
  trailingSlash: true,
  // Two root layouts, (es) and (en), so the 404 page lives in app/global-not-found.tsx.
  experimental: { globalNotFound: true },
};

export default nextConfig;
