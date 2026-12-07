# SEO strategy — EndlesslyGreene

**Positioning:** Premium, independent web design for contractors and home-service businesses in the United States.

**Canonical site:** https://www.endlesslygreene.com

## Principles

1. Accurate business identity over keyword volume.
2. Standard crawlable HTML, robots, sitemap, and verified structured data first.
3. No fabricated locations, reviews, clients, or performance claims.
4. No design or animation changes for SEO theater.
5. Content expansion only with distinct usefulness — present architecture before building pages.

## Current technical posture

| Layer | Status |
|---|---|
| Titles / descriptions / canonicals / OG | Implemented |
| Production indexability (`VERCEL_ENV=production`) | Implemented |
| Sitemap (public routes only) | Implemented |
| Robots (search allow + training withhold) | Implemented — see `CRAWLER_POLICY.md` |
| Organization / WebSite / Service / WebPage JSON-LD | Implemented |
| Interior BreadcrumbList (Privacy / Terms) | Implemented |
| `llms.txt` | Deferred — no proven search benefit |

## Document map

| File | Purpose |
|---|---|
| `CRAWLER_POLICY.md` | Search vs training crawler rules |
| `AI_SEARCH_STRATEGY.md` | AEO / GEO retrieval posture |
| `KEYWORD_MAP.md` | Qualitative intent → page mapping |
| `CONTENT_ROADMAP.md` | Proposed pages — **approval required before build** |
| `SEARCH_CONSOLE_SETUP.md` | GSC / Bing / IndexNow setup (manual) |
| `SEO_VALIDATION_REPORT.md` | Latest verification results |

## Near-term priorities (no new pages yet)

1. Deploy current `dev` technical SEO + crawler policy when ready.
2. Complete Search Console + Bing ownership and sitemap submit (`SEARCH_CONSOLE_SETUP.md`).
3. Approve or revise `CONTENT_ROADMAP.md` before any service/industry URLs ship.
4. `GPTBot` / `Google-Extended` allowed (2026-12-07) for broader AI recognition — not a ranking guarantee.
