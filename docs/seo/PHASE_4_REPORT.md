# Phase 4 Report — Structured Data

Date: December 10, 2026  
Branch: `dev`  
Status: Complete — awaiting authorization for Phase 5 or deploy  
Authorization: Owner authorized Phase 4

---

## Summary

Resolved sitewide homepage `WebPage` duplication, added website redesign to the Organization service graph, aligned Service entities with visible homepage service copy, and added homepage `FAQPage` markup that matches visible FAQ answers exactly.

No fabricated addresses, ratings, reviews, or prices.

---

## Issues addressed

| Issue | Resolution |
|---|---|
| Homepage `WebPage` emitted on every URL via root `JsonLd` | Removed from sitewide graph; homepage-only via `HomeJsonLd` |
| Organization omitted redesign | Fourth `Service` + `makesOffer` entry added |
| Service copy drifted from homepage cards | Shared `lib/home-content.ts` drives UI + schema |
| No FAQ structured data despite visible FAQs | Homepage `FAQPage` with 4 `Question`/`Answer` pairs |
| Conflicting entity scope | Interior pages keep path-scoped `WebPage` + `BreadcrumbList` only |

---

## Files changed

| File | Change |
|---|---|
| `lib/home-content.ts` | Shared homepage services + FAQs |
| `app/components/JsonLd.tsx` | Organization + WebSite + 4 Services only |
| `app/components/HomeJsonLd.tsx` | Homepage WebPage + FAQPage |
| `app/page.tsx` | Uses shared content + renders `HomeJsonLd` |
| `app/components/PageJsonLd.tsx` | Comment clarifying homepage isolation |
| `docs/seo/PHASE_4_REPORT.md` | This report |

---

## Rendered graph validation (local `next start`)

### Homepage `/`

Block 1 types: `Organization`, `WebSite`, `Service` ×4  

Services:

1. Custom website design  
2. Website development services  
3. Website redesign services  
4. Website hosting and maintenance  

Block 2 types: `WebPage`, `FAQPage`  

- WebPage `@id`: `https://www.endlesslygreene.com/#webpage`  
- FAQPage questions: 4 (first: “Who is EndlesslyGreene for?”)  

### Interior sample `/services/website-redesign`

Block 1: sitewide Organization / WebSite / Services  
Block 2: `WebPage` + `BreadcrumbList` for that path only  
No homepage FAQPage on interior routes  
Interior WebPage `@id`: `…/services/website-redesign#webpage`

---

## Build / QA

| Check | Result |
|---|---|
| `npm run build` | Passed |
| Linter | No issues on edited files |
| JSON parse of rendered `ld+json` | Passed |
| Schema.org validator UI | **Not run** (manual owner optional) |
| Google Rich Results Test UI | **Not run** (manual owner optional) |
| Deploy / merge | **Not performed** |

Recommended owner validation:

- https://validator.schema.org/  
- https://search.google.com/test/rich-results  

Note: FAQ / Service markup does not guarantee rich results.

---

## Remaining

1. Phase 5 — roofing / HVAC / remodeling industry pages  
2. Phase 6 — educational resources  
3. Optional: Service-specific FAQPage on service pages after visible FAQs exist there (already visible; can add later)  
4. Authorized deploy of Phases 2–4  
