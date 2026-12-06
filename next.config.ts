import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [70],
    localPatterns: [{ pathname: "/images/**", search: "" }],
    // Photos uploaded from the admin panel live in Supabase Storage.
    remotePatterns: [{ protocol: "https", hostname: "*.supabase.co", pathname: "/storage/v1/object/public/**" }],
    minimumCacheTTL: 60 * 60 * 24 * 30, // photos rarely change; cache resized copies for 30 days
  },
  experimental: {
    // Admin photo uploads go through a server action; allow up to 4 MB (Vercel's limit is 4.5 MB).
    serverActions: { bodySizeLimit: "4.2mb" },
  },
  async headers() {
    // Let browsers reuse photos and videos for a day, then refresh them quietly in the background,
    // so a file replaced under the same name still reaches visitors within a day.
    return [
      { source: "/videos/:path*", headers: [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" }] },
      { source: "/images/:path*", headers: [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" }] },
    ];
  },
};

export default nextConfig;
