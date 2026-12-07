# Search Console & Bing setup — EndlesslyGreene

Manual owner actions only. **Do not invent verification tokens, change DNS, or submit URLs without authorization.**

Production property: `https://www.endlesslygreene.com`  
Also consider domain property covering apex + www after DNS verification.

**Owner update (2026-12-07):** Google Search Console and Bing Webmaster Tools setup reported complete manually. After the next production deploy, resubmit / refresh `https://www.endlesslygreene.com/sitemap.xml` so new service, industry, resource, and work URLs are discovered.

## Google Search Console

1. Open [Google Search Console](https://search.google.com/search-console).
2. Add property:
   - Prefer **Domain** property `endlesslygreene.com` (DNS TXT), or
   - URL-prefix `https://www.endlesslygreene.com`.
3. Verify ownership (DNS via the domain registrar / Google Workspace DNS — do not disturb mail MX records).
4. Submit sitemap: `https://www.endlesslygreene.com/sitemap.xml`
5. Use URL Inspection on `/`, `/privacy`, `/terms` after deploy of current SEO work.
6. **Search generative AI control** (AI Overviews / AI Mode grounding on Search): review in Search Console settings when available — this is separate from `Google-Extended` in robots.txt.  
   Source: [Google-Extended overview](https://developers.google.com/crawling/docs/google-extended)

## Bing Webmaster Tools

1. Open [Bing Webmaster Tools](https://www.bing.com/webmasters/).
2. Add `https://www.endlesslygreene.com` (import from GSC if offered).
3. Verify ownership.
4. Submit the same sitemap URL.
5. Confirm Bingbot is not blocked in WAF / Vercel firewall (allow legitimate crawlers; verify claims — do not trust spoofed UAs alone).

Note: Some Bing help article URLs returned 404 during the 2026-12-07 research pass; use the Webmaster Tools UI as source of truth.

## IndexNow (optional)

- Spec: https://www.indexnow.org/
- Useful after meaningful URL publishes (new service/resource pages).
- Requires a key file or header on the site — implement only when approved and pages exist to notify.
- Not a substitute for sitemaps.

## Analytics

- Existing GTM → GA4 path is documented in `TRACKING.md`.
- Avoid duplicate GA installs.
- Do not treat AI-chat citations as a GA primary KPI.

## After verification — watch

- Coverage / indexing of the three public URLs
- Query themes aligned to contractor web design
- Crawl anomalies on `/prototypes` or `/screen` (should stay non-indexed / 404 in production)
