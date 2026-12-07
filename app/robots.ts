import type { MetadataRoute } from "next";
import { isProductionIndexingEnabled, SITE_URL } from "../lib/site";

/**
 * Paths that must stay out of search indexes.
 * Prototypes/screen are also blocked by production middleware;
 * remaining entries are defense in depth for legacy or non-public assets.
 */
const NON_PUBLIC_PATHS = [
  "/prototypes/",
  "/screen/",
  "/brand-assets/",
  "/scripts/",
  "/og-image.png",
  "/og-image.jpg",
];

/**
 * Production robots policy for search + AI discovery.
 *
 * Search / retrieval (allowed):
 * - Googlebot — Google Search (AI Overviews / AI Mode use Search indexing;
 *   Search generative-AI grounding is also controlled in Search Console)
 * - Bingbot — Bing Search / Microsoft Copilot via the Bing index
 * - OAI-SearchBot — ChatGPT Search
 * - PerplexityBot — Perplexity search results
 *
 * Training / broader AI use (allowed by owner approval 2026-12-07):
 * - GPTBot — OpenAI generative AI foundation-model training
 * - Google-Extended — Google foundation-model training and non-Search grounding
 *   (does not change Google Search ranking; helps Gemini-class grounding outside Search)
 *
 * Sources:
 * https://developers.openai.com/api/docs/bots
 * https://developers.google.com/crawling/docs/crawlers-fetchers/google-common-crawlers
 * https://developers.google.com/crawling/docs/google-extended
 * https://docs.perplexity.ai/docs/resources/perplexity-crawlers
 */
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
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: NON_PUBLIC_PATHS,
      },
      {
        userAgent: [
          "Googlebot",
          "Bingbot",
          "OAI-SearchBot",
          "PerplexityBot",
          "GPTBot",
          "Google-Extended",
        ],
        allow: "/",
        disallow: NON_PUBLIC_PATHS,
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
