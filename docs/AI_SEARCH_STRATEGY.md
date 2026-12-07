# AI search strategy — EndlesslyGreene

Goal: remain accurately retrievable in Google AI features, ChatGPT Search, Bing Copilot, and Perplexity — without authorizing foundation-model training by default.

## How each platform reaches the site

| Platform | Primary access path | Site control |
|---|---|---|
| Google Search / AI Overviews / AI Mode | `Googlebot` + Search index | Allow crawl; AI Overviews grounding on Search is a **Search Console** control, not `Google-Extended` |
| ChatGPT Search | `OAI-SearchBot` | Allowed in `robots.txt` |
| Bing / Copilot | `Bingbot` + Bing index | Allowed in `robots.txt` |
| Perplexity | `PerplexityBot` | Allowed; not used for foundation-model training per Perplexity docs |

Training / non-Search grounding tokens (`GPTBot`, `Google-Extended`) are **allowed** as of 2026-12-07 (owner approval for broader AI visibility). Details: `CRAWLER_POLICY.md`.

## What AI systems should be able to answer from public HTML

- What EndlesslyGreene is (independent web design agency)
- Who it serves (contractors and home-service businesses)
- What it offers (design, development, hosting & maintenance)
- Where work examples live (homepage portfolio concepts — labeled as concepts)
- How to contact (`info@endlesslygreene.com` on legal pages; homepage inquiry form)

## Extraction posture (no visible redesign)

- Keep answers in server-rendered HTML (already present on the homepage).
- Prefer factual, concise statements already on-page over new FAQ blocks.
- Do not cloak crawler-specific copy.
- Do not ship `llms.txt` for ranking speculation (see crawler policy evaluation).

## Recommended content clarity (needs copy approval)

Small optional homepage/support text improvements that would help answer engines without changing layout:

1. One plain sentence that hosting and maintenance are included services (already in Services).
2. Explicit “design concepts” wording near portfolio if any line still reads ambiguous to skimmers (Work cards already say “concept”).
3. A dedicated FAQ or resources page later — not on the hero — if educational depth is approved (`CONTENT_ROADMAP.md`).

## Measurement (when tools are connected)

- Organic queries / landing pages in Search Console
- Bing Webmaster performance
- Referrals that identify AI assistants (when present in analytics)
- Do **not** treat a single ChatGPT/Perplexity answer as a ranking KPI

## Official references

- https://developers.google.com/search/docs
- https://developers.google.com/crawling/docs/google-extended
- https://developers.openai.com/api/docs/bots
- https://docs.perplexity.ai/docs/resources/perplexity-crawlers
