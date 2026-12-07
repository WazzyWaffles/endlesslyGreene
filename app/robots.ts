import type { MetadataRoute } from "next";
import { isProductionIndexingEnabled, SITE_URL } from "../lib/site";

export default function robots(): MetadataRoute.Robots {
  if (!isProductionIndexingEnabled()) {
    return {
      rules: {
        userAgent: "*",
        disallow: "/",
      },
    };
  }

  return {
    rules: {
      userAgent: "*",
      allow: "/",
      // Prototypes and HTML mockups are blocked in production middleware;
      // keep disallow as a crawler hint if paths ever become reachable.
      // Legacy public OG filenames are removed; keep disallow as defense in depth.
      disallow: [
        "/prototypes/",
        "/screen/",
        "/brand-assets/",
        "/scripts/",
        "/og-image.png",
        "/og-image.jpg",
      ],
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
