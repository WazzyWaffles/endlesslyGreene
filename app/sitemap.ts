import type { MetadataRoute } from "next";
import { INDEXABLE_CONTENT_PATHS } from "../lib/content-routes";
import { absoluteUrl } from "../lib/site";

/**
 * Only public, indexable routes. Prototype and screen mockups are excluded.
 * lastModified is omitted unless a real content-change date is known.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const core: MetadataRoute.Sitemap = [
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

  const content: MetadataRoute.Sitemap = INDEXABLE_CONTENT_PATHS.map((path) => ({
    url: absoluteUrl(path),
    changeFrequency: "monthly" as const,
    priority: path.startsWith("/services/")
      ? 0.8
      : path.startsWith("/industries/")
        ? 0.7
        : path.startsWith("/work/")
          ? 0.6
          : 0.65,
  }));

  return [...core, ...content];
}
