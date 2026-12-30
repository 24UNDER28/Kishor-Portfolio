import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Dev only. Next 16 blocks cross-origin requests to dev resources
  // (/_next/hmr) from hosts that are not allowlisted. The live-preview
  // proxy serves this dev server from an `{port}-{sandbox}.e2b.app` host
  // (and local checks may use 127.0.0.1); without this, the Turbopack HMR
  // client is rejected, React never hydrates, and the server-rendered
  // preloader curtain stays covering the page forever (black screen).
  // `localhost` is already allowed by default. Production is unaffected.
  allowedDevOrigins: ["127.0.0.1", "*.e2b.app"],
  poweredByHeader: false,
  reactStrictMode: true,
  cacheComponents: true,
  partialPrefetching: true,
  experimental: {
    // Ship only the exports actually used from the big client libraries.
    optimizePackageImports: ["framer-motion", "lucide-react"],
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
