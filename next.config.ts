import type { NextConfig } from "next";

/**
 * Static export: `npm run build` writes a plain HTML/CSS site to `out/`,
 * which can be hosted anywhere (GitHub Pages, Netlify, Vercel, any web server).
 */
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
};

export default nextConfig;
