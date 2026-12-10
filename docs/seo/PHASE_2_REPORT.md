# Phase 2 Report — Homepage Optimization

Date: December 10, 2026  
Branch: `dev`  
Status: Complete — awaiting authorization for Phase 3  
Authorization: Owner authorized Phase 2 after Phase 1 architecture lock

---

## Summary

Homepage now owns the **contractor website design** cluster with updated metadata, H1, expanded main content, linked service cards (including redesign), industry specialization copy, process, FAQ, and a stronger contact CTA.

Premium dark aesthetic, green accents, hero devices, Motion animations, Work presentations, and single `/#contact` CTA are preserved.

No new routes were created. No industry URLs were linked (Phase 5 still pending).

---

## Files changed

| File | Change |
|---|---|
| `lib/site.ts` | Homepage title + description constants |
| `app/page.tsx` | Metadata absolute title; problems, services (4 linked), industries, process, FAQ, CTA copy |
| `app/components/Hero.tsx` | H1 + lede |
| `app/components/Reveal.tsx` | Chips include redesign |
| `app/components/Work.tsx` | Portfolio intro expanded |
| `app/home.module.css` | 2×2 service cards, prose, FAQ styles |
| `docs/seo/PHASE_2_REPORT.md` | This report |
| `docs/seo/PHASE_1_ARCHITECTURE.md` | Status note |

---

## Metadata

| Field | Previous | New | Characters |
|---|---|---|---|
| Title | EndlesslyGreene \| Web Design for Contractors | Premium Contractor Website Design \| EndlesslyGreene | 44 → **51** |
| Description | Professional website design, development, hosting and maintenance for contractors and home-service businesses. | EndlesslyGreene designs custom websites for contractors, roofing, HVAC and remodeling businesses. Build credibility with professional web design. | 110 → **145** |
| H1 | Your business. Better represented. | Premium Website Design for Contractors | — |
| Canonical | `/` → https://www.endlesslygreene.com | Unchanged | — |

Root layout default title/description inherit the same constants. Homepage uses `title.absolute` to avoid double brand suffixes.

---

## Content

| Metric | Previous | New |
|---|---|---|
| Main-content words (rendered) | ~244–247 | **798** (local production `next start`) |
| FAQ | None | 4 owner questions |
| Service cards | 3 unlinked | **4 linked** to existing `/services/*` |
| Industry mentions | Generic home-service | Roofing, HVAC, remodeling named (no premature links) |

### Primary / supporting keywords used naturally

- contractor website design  
- contractor web design  
- custom website design  
- website development services  
- website redesign services  
- website hosting and maintenance  
- website design agency / web design company (sparingly)  
- home service website design  
- roofing / HVAC / remodeling (positioning, not linked yet)

---

## Internal links added (existing routes only)

- `/services/contractor-web-design` — Custom website design  
- `/services/website-development` — Website development services  
- `/services/website-redesign` — Website redesign services  
- `/services/hosting-maintenance` — Website hosting and maintenance  
- `#work` — Explore our work (unchanged secondary path)  
- `#contact` — Primary conversion destination  

Not linked (Phase 5): `/industries/roofing`, `/industries/hvac`, `/industries/remodeling`

---

## Images / alt

| Item | Status |
|---|---|
| Hero devices | Preserved; decorative empty alt + sr-only description |
| Work cards | Existing descriptive alts unchanged |
| New before/after | Not added — not authorized |
| New homepage gallery images | Not required for Phase 2 minimum |

---

## Build / QA

| Check | Result |
|---|---|
| `npm run build` | Passed |
| Linter on edited files | No issues reported |
| Deploy | **Not performed** |
| Merge to main | **Not performed** |

---

## Remaining for later phases

1. Phase 3 — Optimize four service pages to mapped keyword ownership and word targets.  
2. Phase 4 — Structured data (redesign offer, homepage WebPage duplication, FAQPage if appropriate).  
3. Phase 5 — Create roofing / HVAC / remodeling pages; then add homepage links.  
4. Phase 6 — Educational resources.  
5. Optional: authorized before/after visual on homepage.  
6. Mobile/a11y/performance pass after content settles.

---

## Decisions still needing approval

- Begin Phase 3 service-page optimization.  
- Whether to deploy Phase 2 alone or wait for Phase 3.  
- Before/after asset authorization (optional).
