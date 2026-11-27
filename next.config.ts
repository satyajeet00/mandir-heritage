import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // The old default address forwards to the chosen free one, keeping the path.
  redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "mandir-heritage.vercel.app" }],
        destination: "https://rammal.vercel.app/:path*",
        permanent: true,
      },
    ];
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
