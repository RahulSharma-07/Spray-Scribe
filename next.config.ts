import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  // Never bundle these native/server-only packages with webpack
  serverExternalPackages: ["razorpay", "bcryptjs", "@prisma/client", "prisma"],
  webpack: (config, { isServer }) => {
    if (!isServer) {
      // On the client bundle, replace razorpay with an empty module
      config.resolve.alias = {
        ...config.resolve.alias,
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
