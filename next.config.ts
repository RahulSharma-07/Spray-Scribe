import type { NextConfig } from "next";
import type { Configuration } from "webpack";

const nextConfig: NextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },

  /**
   * serverExternalPackages: tell Next.js NOT to bundle these packages.
   * They are native Node.js modules loaded at runtime, not at build time.
   * This is the primary protection against "Module not found: razorpay".
   */
  serverExternalPackages: [
    "razorpay",
    "bcryptjs",
    "@prisma/client",
    "prisma",
  ],

  webpack(config: Configuration, { isServer }: { isServer: boolean }) {
    if (!isServer) {
      /**
       * On the CLIENT bundle webpack must never try to resolve 'razorpay'.
       * Setting the alias to `false` replaces every import with an empty
       * module — equivalent to `module.exports = {}`.
       * This is webpack's official way to stub out server-only packages.
       */
      config.resolve = config.resolve ?? {};
      config.resolve.alias = {
        ...(config.resolve.alias as Record<string, unknown>),
        razorpay: false,
      };
    }
    return config;
  },

  images: {
    remotePatterns: [
      { protocol: "https", hostname: "res.cloudinary.com" },
      { protocol: "https", hostname: "lh3.googleusercontent.com" },
      { protocol: "https", hostname: "avatars.githubusercontent.com" },
    ],
  },

  experimental: {
    serverActions: {
      allowedOrigins: ["localhost:5000", "*.vercel.app"],
    },
  },
};

export default nextConfig;
