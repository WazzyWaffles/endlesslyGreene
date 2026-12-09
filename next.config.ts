import type { NextConfig } from "next";
import {
  CSP_REPORT_ONLY_HEADER,
  ENFORCED_SECURITY_HEADERS,
} from "./lib/security/headers";

const nextConfig: NextConfig = {
  // Do not advertise the framework in responses.
  poweredByHeader: false,

  // Keep client bundles free of source maps in production.
  productionBrowserSourceMaps: false,

  images: {
    formats: ["image/avif", "image/webp"],
  },

  async redirects() {
    return [
      // Canonical host: apex → www (permanent). Vercel also enforces HTTPS.
      {
        source: "/:path*",
        has: [{ type: "host", value: "endlesslygreene.com" }],
        destination: "https://www.endlesslygreene.com/:path*",
        permanent: true,
      },
    ];
  },

  async headers() {
    const securityHeaders = [
      ...ENFORCED_SECURITY_HEADERS,
      CSP_REPORT_ONLY_HEADER,
    ];

    return [
      {
        source: "/:path*",
        headers: securityHeaders,
      },
      {
        // Live portfolio miniatures (X-Frame-Options set in middleware).
        source: "/embed/:path*",
        headers: [
          {
            key: "X-Robots-Tag",
            value: "noindex, nofollow",
          },
          {
            key: "Cache-Control",
            value: "no-store",
          },
        ],
      },
      {
        // Defense in depth if /screen is ever reachable outside production gate.
        source: "/screen/:path*",
        headers: [
          {
            key: "X-Robots-Tag",
            value: "noindex, nofollow",
          },
          {
            key: "Cache-Control",
            value: "no-store",
          },
        ],
      },
      {
        source: "/prototypes/:path*",
        headers: [
          {
            key: "X-Robots-Tag",
            value: "noindex, nofollow",
          },
          {
            key: "Cache-Control",
            value: "no-store",
          },
        ],
      },
      {
        source: "/devices/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        source: "/concepts/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
