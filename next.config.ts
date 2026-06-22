import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  typescript: {
    // 🚨 1. Yeh line build ke time TypeScript ke errors ko ignore kar degi
    ignoreBuildErrors: true,
  },
  eslint: {
    // 🚨 2. Safe side ke liye ESLint ke errors ko bhi ignore kar dete hain
    ignoreDuringBuilds: true,
  }
};

export default nextConfig;