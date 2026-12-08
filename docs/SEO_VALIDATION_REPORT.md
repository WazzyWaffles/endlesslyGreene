# SEO validation report

Date: 2026-12-07 (final Phase 16 audit)  
Branch / commit: `main` @ `6b9a7c2`  
Method: `VERCEL_ENV=production npm run build` → `next start` on `127.0.0.1:3470`; Playwright browser checks; live checks against `https://www.endlesslygreene.com`.  
No merge, push, or deploy was performed by this audit.

## Verdict

Technical SEO and AI-search readiness for the current public surface **pass** on local production build and match live production for the checks below. Remaining items are owner tooling (Search Console / Bing), field Core Web Vitals, and optional Rich Results UI validation — not blocking code defects found in this pass.

## Requested test matrix

| Test | Result | Evidence |
|---|---|---|
| Metadata | **Pass** | Homepage title/description match master plan; unique titles + descriptions on sampled interior routes; OG/Twitter present; `lang="en-US"`; no meta keywords |
| Canonical URLs | **Pass** | Homepage `https://www.endlesslygreene.com`; interiors use www path form; apex `endlesslygreene.com` → www 308; http → https 308 |
| Sitemap | **Pass** | 19 public www URLs; no prototypes/screen; local and live identical |
| Robots directives | **Pass** | Allow `/` with non-public disallows; explicit Googlebot, Bingbot, OAI-SearchBot, PerplexityBot, GPTBot, Google-Extended; sitemap absolute URL; meta `index, follow` under `VERCEL_ENV=production` |
| Structured data | **Pass** | Organization + WebSite + WebPage + 3× Service (+ email); interiors add WebPage + BreadcrumbList; no LocalBusiness; no fabricated address/ratings |
| Search crawler accessibility | **Pass** | Googlebot UA receives same HTML body as browser UA; robots allowlist present locally and live; `/prototypes/*` 404 + `X-Robots-Tag: noindex, nofollow` |
| Server-rendered HTML | **Pass** | Agency, services, about, contact copy in initial HTML; semantic `header`/`nav`/`main`/`section`/`article`/`footer`; noscript opacity override for motion |
| Production build | **Pass** | `next build` succeeded; 27 static routes generated including content URLs, `/robots.txt`, `/sitemap.xml` |
| Browser console errors | **Pass*** | No app/page exceptions. Only CSP report-only `upgrade-insecure-requests` console noise and Permissions-Policy `interest-cohort` warning (security headers) |
| Hydration errors | **Pass** | No hydration mismatch messages (local Playwright + live Playwright) |
| Existing animations | **Pass** | Hero float layers present; Reveal sections animate to opacity 1 on scroll in Playwright; content remains in DOM while off-screen opacity ~0 |
| Mobile responsiveness | **Pass** | iPhone 14 viewport: no horizontal overflow; hero devices + glass panel + chips intact |
| Visual regressions | **Pass** | Local desktop/mobile and live desktop hero match approved composition (monitor, iPhone, glass copy, nav, CTA) |

\*Console: treat CSP/Permissions-Policy browser warnings as non-blocking; not React or runtime failures.

## Prior audit deltas (vs earlier `SEO_VALIDATION_REPORT`)

| Topic | Prior note | Final status |
|---|---|---|
| Training crawlers deferred | Deferred | **Allowed** (owner approval 2026-12-07) — GPTBot + Google-Extended in `robots.txt` |
| Content URLs deferred | Proposed only | **Shipped** — 4 services, 3 industries, resources index + 5 guides, 3 concept work pages in sitemap |
| Live lagging `dev` | Risk | **Cleared for audited surfaces** — live robots, sitemap (19 URLs), homepage metadata, and sample interior pages match local build |

## HTTP status (local prod)

All 19 public routes: **200**.  
`/prototypes/mast`, `/screen`, `/llms.txt`, unknown path: **404**.

Live sample: `/`, `/robots.txt`, `/sitemap.xml`, `/privacy`, `/terms`, `/services/contractor-web-design`, `/work/atelier` → **200**; `/prototypes/mast` → **404**.

## Not tested / out of scope this pass

| Item | Status |
|---|---|
| Google Rich Results Test / Schema Markup Validator UI | **Not tested** (structure validated in HTML; official UI not run) |
| Search Console / Bing Webmaster ownership & sitemap submit | **Not tested** (owner action — see `SEARCH_CONSOLE_SETUP.md`) |
| Core Web Vitals field (CrUX) / lab Lighthouse score card | **Not tested** |
| Vercel Firewall bot challenge behavior against verified crawler IPs | **Not tested** |
| DNS / Google Workspace email side effects of a new deploy | **Not tested** (no deploy performed) |
| Shipping `/llms.txt` | Intentionally not shipped |

## Image alt notes

- Portfolio concept images: descriptive alts present.
- Hero Studio Display / iPhone chrome: `alt=""` inside `aria-hidden` stage (decorative) — acceptable.

## Internal links

Crawled hrefs from `/`, legal, one service, industry, resources, and work page: **33** unique same-origin paths checked, **0** broken.
