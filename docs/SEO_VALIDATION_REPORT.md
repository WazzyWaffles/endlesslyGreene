# SEO validation report

Date: 2026-12-07 (updated after content roadmap + crawler allowlist)  
Branch: `dev`  
Method: `VERCEL_ENV=production npm run build`. Live production deploy of these exact changes was **not** performed in this pass.

## Build

- `next build` succeeded (App Router static generation including `/`, `/privacy`, `/terms`, `/robots.txt`, `/sitemap.xml`).

## Robots (`/robots.txt`)

| Check | Result |
|---|---|
| Default allow `/` with non-public disallows | Pass |
| Explicit allow: Googlebot, Bingbot, OAI-SearchBot, PerplexityBot, GPTBot, Google-Extended | Pass |
| Sitemap absolute URL | Pass — `https://www.endlesslygreene.com/sitemap.xml` |
| Non-production gate (`VERCEL_ENV` ≠ production → disallow all) | Implemented in source |

## Sitemap

| Check | Result |
|---|---|
| 19 public URLs (home, legal, services, industries, resources, work) | Pass |
| www host | Pass |
| No prototypes / screen URLs | Pass |

## Homepage indexing & identity

| Check | Result |
|---|---|
| `meta robots` index,follow (prod env) | Pass |
| Canonical `https://www.endlesslygreene.com` | Pass |
| Title / description match strategy | Pass |
| SSR text: agency, services, about, contact | Pass |
| JSON-LD Organization + WebSite + WebPage + Services | Pass |
| Email `info@endlesslygreene.com` in JSON-LD | Pass |
| Noscript opacity override for motion | Pass |
| `/prototypes/*` production 404 + `X-Robots-Tag: noindex, nofollow` | Pass |

## Interior pages

| Check | Result |
|---|---|
| Privacy / Terms unique titles + canonicals | Pass (prior technical SEO + retained) |
| Privacy / Terms WebPage + BreadcrumbList JSON-LD | Added this pass — covered by subsequent build |

## Deferred / out of scope this pass

- Allowing AI training crawlers
- Shipping `/llms.txt`
- New public content URLs
- DNS / Search Console verification (owner action)
- Deploy to production / merge to `main`
- Core Web Vitals field study

## Not verified live on endlesslygreene.com

Production CDN still serves the previously deployed revision until `dev` is deployed. Local prod build confirms the new robots/JSON-LD behavior.
