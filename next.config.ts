import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // /swissroc resizes the large R2 key visuals with next/image.
  images: {
    remotePatterns: [new URL("https://pub-d06dba79afa34752bb945ab0ce6ee194.r2.dev/media/**")],
    qualities: [75],
  },
  // Pages d'offre prospects : fichiers statiques dans public/offre/<slug>/index.html
  async rewrites() {
    return [{ source: "/offre/:slug", destination: "/offre/:slug/index.html" }];
  },
  async redirects() {
    return [{ source: "/offre", destination: "/", permanent: false }];
  },
  async headers() {
    return [
      {
        source: "/offre/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" }],
      },
      {
        source: "/swissroc",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" }],
      },
    ];
  },
};

export default nextConfig;
