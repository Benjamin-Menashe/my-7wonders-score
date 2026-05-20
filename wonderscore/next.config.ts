import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Needed for Prisma in Next.js
  serverExternalPackages: ["@prisma/client"],
};

export default nextConfig;
