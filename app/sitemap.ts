import type { MetadataRoute } from "next";
import { SITE_URL } from "../lib/site";

/**
 * Only public, indexable routes. Prototype and screen mockups are excluded.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_URL,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
