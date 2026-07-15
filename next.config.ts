import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Curated, high-resolution property photography is served from Unsplash's
    // CDN and optimized through Next's built-in Image Optimization API.
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
    // Next 16 restricts allowed `quality` values; premium photography wants a
    // crisper grade than the lone default of 75.
    qualities: [75, 85, 90],
  },
};

export default nextConfig;
