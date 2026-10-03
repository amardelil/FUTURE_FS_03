import type { NextConfig } from "next";

// Read the Supabase hostname from env, with a hardcoded fallback so
// the config always has a valid host even if .env.local isn't loaded
// at config-evaluation time.
const SUPABASE_HOSTNAME =
  process.env.NEXT_PUBLIC_SUPABASE_URL
    ? new URL(process.env.NEXT_PUBLIC_SUPABASE_URL).hostname
    : "dailsqsulmzlvagycsec.supabase.co"; // ← your actual Supabase host

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      // Supabase Storage — property photos, floor plans, etc.
      {
        protocol: "https",
        hostname: SUPABASE_HOSTNAME,
        pathname: "/storage/v1/object/public/**",
      },
      // Unsplash — external stock imagery
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
};

export default nextConfig;