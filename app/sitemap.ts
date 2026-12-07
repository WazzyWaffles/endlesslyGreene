import type { MetadataRoute } from "next";
import { absoluteUrl } from "../lib/site";

/**
 * Only public, indexable routes. Prototype and screen mockups are excluded.
 * lastModified is omitted unless a real content-change date is known.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: absoluteUrl("/"),
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: absoluteUrl("/privacy"),
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: absoluteUrl("/terms"),
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];
}
