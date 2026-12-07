# Crawler policy — EndlesslyGreene

Last updated: 2026-12-07 (owner approved GPTBot + Google-Extended for AI visibility).

Production host: `https://www.endlesslygreene.com`  
Implemented in: `app/robots.ts`

## Goals

1. Keep public pages crawlable and indexable for legitimate search and AI search.
2. Allow search retrieval crawlers and (as of 2026-12-07) approved training / non-Search grounding tokens that can improve AI recognition of the brand.
3. Prefer standard HTML, `robots.txt`, and `sitemap.xml` over experimental files.

## Allowed crawlers

| Token | Platform | Role | Official source |
|---|---|---|---|
| `Googlebot` | Google Search | Indexing (incl. Search features) | [Google common crawlers](https://developers.google.com/crawling/docs/crawlers-fetchers/google-common-crawlers) |
| `Bingbot` | Bing / Copilot retrieval via Bing index | Indexing crawler | Bing Webmaster Tools |
| `OAI-SearchBot` | ChatGPT Search | Search crawler | [OpenAI crawlers](https://developers.openai.com/api/docs/bots) |
| `PerplexityBot` | Perplexity search | Search crawler (not foundation-model training) | [Perplexity crawlers](https://docs.perplexity.ai/docs/resources/perplexity-crawlers) |
| `GPTBot` | OpenAI | Foundation-model training (may improve model familiarity; Search still uses `OAI-SearchBot`) | [OpenAI crawlers](https://developers.openai.com/api/docs/bots) |
| `Google-Extended` | Google generative AI | Training + non-Search grounding (does **not** change Google Search ranking; AI Overviews on Search also use Search Console controls) | [Google-Extended](https://developers.google.com/crawling/docs/google-extended) |

Default `User-agent: *` also allows public paths, with non-public path disallows.

## Expectation note (accurate, not hype)

- ChatGPT **Search** visibility is driven primarily by `OAI-SearchBot` + useful public HTML (already allowed before this change).
- Google **Search / AI Overviews** visibility is driven by `Googlebot` + Search quality; `Google-Extended` mainly affects training and grounding **outside** Search.
- Allowing `GPTBot` / `Google-Extended` can still help broader AI products recognize and cite the business; it is not a ranking guarantee.

## User-initiated fetchers

| Token | Notes |
|---|---|
| `ChatGPT-User` | User-triggered; robots.txt may not apply |
| `Perplexity-User` | User-triggered; generally ignores robots.txt |

## Non-public path restrictions

- `/prototypes/`, `/screen/`, `/brand-assets/`, `/scripts/`
- legacy `/og-image.png`, `/og-image.jpg`

Preview / non-production: `Disallow: /` when `VERCEL_ENV` is not `production`.

## `llms.txt`

Still deferred — optional convention, not required for search discovery. Revisit only for a concrete agent-docs use case.
