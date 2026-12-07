import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",

  basePath: "/git-soranam",

  trailingSlash: true,

  allowedDevOrigins: ["192.168.56.1"],

  images: {
    unoptimized: true,
    qualities: [75, 100],
  },

  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;