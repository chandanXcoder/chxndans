import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  redirects() {
    return [{ source: "/about/events", destination: "/about/clubs#events", permanent: true }];
  },
  partialPrefetching: true,
  turbopack: {
    // pin the root to this folder: a stray package-lock.json in the home directory
    // otherwise makes Next.js guess the wrong workspace root and warn on every start
    root: path.join(__dirname),
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
