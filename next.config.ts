import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // Canonical host: apex → www (permanent).
      {
        source: "/:path*",
        has: [{ type: "host", value: "endlesslygreene.com" }],
        destination: "https://www.endlesslygreene.com/:path*",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        // Static HTML mockups under /screen are not public marketing pages.
        source: "/screen/:path*",
        headers: [
          {
            key: "X-Robots-Tag",
            value: "noindex, nofollow",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
