# Phase 1 — Architecture and Keyword Alignment

Version: 1.0  
Date: December 10, 2026  
Status: Complete — Phase 2 authorized and implemented  
References: `KEYWORD_MASTER.md`, `KEYWORD_MAPPING.md`, `SEO_AEO_SOP.md`, Phase 0 audit

---

## 1. PURPOSE

Lock page ownership, preserve indexed URLs, define create-later routes, and specify the internal-linking rules for Phases 2–6.

No website source code was changed in Phase 1.

No new pages were created.

---

## 2. CONFIRMED PRODUCTION HOST

Canonical hostname:

`https://www.endlesslygreene.com`

Rules:

- Self-referencing canonicals on all indexable pages.
- Apex redirects to www (already implemented).
- Do not publish private preview URLs in the public sitemap.
- Do not change existing indexed service or industry URLs without an approved migration plan.

---

## 3. KEYWORD OWNERSHIP MATRIX (LOCKED)

| Logical page | Primary keyword cluster | Supporting ownership notes | Confirmed route | Phase action |
|---|---|---|---|---|
| Homepage | contractor website design | Also owns: contractor web design, web design for contractors, websites for contractors, contractor websites, home service website design. May use broader Tier 2 phrases without becoming a generic agency page. | `/` | Phase 2 optimize |
| Web Design | custom website design | Also: website design services, professional website design, custom web design, small business website design, contractor website design company, contractor web design agency | `/services/contractor-web-design` | Phase 3 optimize — **URL preserved** |
| Development | website development services | Also: custom website development, contractor website development, responsive website development | `/services/website-development` | Phase 3 optimize — **URL preserved** |
| Redesign | website redesign services | Also: website redesign, contractor website redesign, roofing/HVAC redesign as supporting mentions | `/services/website-redesign` | Phase 3 optimize — **URL preserved** |
| Hosting & Maintenance | website maintenance services | Also: managed website hosting, website hosting and maintenance, website management services, website care plans, monthly website maintenance | `/services/hosting-maintenance` | Phase 3 optimize — **URL preserved** |
| Roofing | roofing website design | Roofing Tier 3 cluster | `/industries/roofing` | Phase 5 create |
| HVAC | HVAC website design | HVAC Tier 3 cluster | `/industries/hvac` | Phase 5 create |
| Remodeling | remodeling website design | Remodeling Tier 3 cluster | `/industries/remodeling` | Phase 5 create |
| Construction | construction website design | Distinct from homepage only if expanded | `/industries/construction` | Exists — **no expansion unless authorized** |
| Best Contractor Websites | best contractor websites | Also: contractor website examples; best roofing/HVAC/remodeling websites as supporting | `/resources/best-contractor-websites` | Phase 6 create |
| Redesign Cost Guide | website redesign cost | Commercial investigation; no invented EndlesslyGreene pricing | `/resources/website-redesign-cost` | Phase 6 create |
| Maintenance Cost Guide | how much does website maintenance cost | | `/resources/website-maintenance-cost` | Later educational |
| Custom vs Template | custom website vs template | | `/resources/custom-vs-template` | Later educational |

Natural keyword overlap is allowed. Duplicate search intent across multiple pages is not.

---

## 4. URL PRESERVATION DECISIONS (LOCKED)

### Preserve without renaming

| Route | Reason |
|---|---|
| `/` | Indexed homepage |
| `/services/contractor-web-design` | Indexed design service URL; maps to custom website design intent |
| `/services/website-development` | Indexed development URL |
| `/services/website-redesign` | Indexed redesign URL |
| `/services/hosting-maintenance` | Indexed hosting/maintenance URL |
| `/industries/construction` | Already live; leave URL intact |
| `/industries/plumbing` | Already live; retain until owner authorizes change |
| `/industries/landscaping` | Already live; retain until owner authorizes change |
| Existing `/resources/*` guides | Already live; retain; do not replace with V2.0 educational pages |
| Existing `/work/*` concept pages | Retain; keep labeled as concepts |

### Create later (do not invent interim stubs)

| Future route | Create in |
|---|---|
| `/industries/roofing` | Phase 5 |
| `/industries/hvac` | Phase 5 |
| `/industries/remodeling` | Phase 5 |
| `/resources/best-contractor-websites` | Phase 6 |
| `/resources/website-redesign-cost` | Phase 6 |
| `/resources/website-maintenance-cost` | After Phase 6 priorities |
| `/resources/custom-vs-template` | After Phase 6 priorities |

### Explicitly not in Phase 2–3

- No new industry pages.
- No new educational pages.
- No route renames.
- No redirects for vanity keyword URLs.
- No deletion of plumbing, landscaping, construction, resources, or work pages.

---

## 5. EXISTING NON-PRIORITY PAGES (POLICY)

These pages remain public and indexable. They are not Phase 2–3 rewrite targets unless separately authorized.

| Route | Role under V2.0 |
|---|---|
| `/industries/plumbing` | Secondary industry page; keep; do not compete with roofing/HVAC/remodeling ownership |
| `/industries/landscaping` | Secondary industry page; keep |
| `/industries/construction` | Exists; construction keyword expansion requires separate approval |
| `/resources/professional-contractor-website` | Related to “what makes a good contractor website”; keep; do not duplicate with a new thin page for unavailable-demand FAQs |
| `/resources/common-contractor-website-mistakes` | Keep |
| `/resources/redesign-vs-rebuild` | Keep; link from redesign service page |
| `/resources/hosting-maintenance-explained` | Keep; link from hosting page |
| `/resources/evaluate-web-design-agency` | Keep |
| `/work/atelier`, `/work/hart-copper`, `/work/groundwork` | Concept portfolio; keep concept labeling |

Homepage and service copy may reference these where natural. Do not strip them from footer/nav registries without authorization.

---

## 6. PRIMARY CTA (LOCKED)

One primary conversion destination:

`/#contact` on the homepage inquiry form.

Rules:

- Service, industry, and resource pages continue to point contact CTAs to `/#contact`.
- Do not add phone, calendar booking, or competing conversion destinations without authorization.
- Homepage may keep `Explore our work` → `#work` as a secondary path into proof; primary business CTA remains contact.

---

## 7. INTERNAL LINKING ARCHITECTURE

### Rule

Do not link to routes that do not exist yet.

During Phases 2–3, homepage and service pages may name roofing, HVAC, and remodeling in copy, but must not link to `/industries/roofing|hvac|remodeling` until Phase 5 ships those pages.

### Phase 2–3 link graph (existing routes only)

```
Homepage (/)
  → /services/contractor-web-design
  → /services/website-development
  → /services/website-redesign
  → /services/hosting-maintenance
  → /#work (portfolio proof)
  → /#contact (primary CTA)
  → optional existing: /industries/construction, /resources, /work/*

Design (/services/contractor-web-design)
  → / (home)
  → /services/website-development
  → /services/website-redesign
  → /services/hosting-maintenance
  → /#work
  → /#contact
  → existing industries/work where natural
  → later: /resources/custom-vs-template (Phase 6+)

Development (/services/website-development)
  → /
  → /services/contractor-web-design
  → /services/website-redesign
  → /services/hosting-maintenance
  → /#contact

Redesign (/services/website-redesign)
  → /
  → /services/contractor-web-design
  → /services/website-development
  → /services/hosting-maintenance
  → /resources/redesign-vs-rebuild
  → /#contact
  → later: /resources/website-redesign-cost (Phase 6)

Hosting (/services/hosting-maintenance)
  → /
  → /services/website-development
  → /services/website-redesign
  → /resources/hosting-maintenance-explained
  → /#contact
  → later: /resources/website-maintenance-cost
```

### Phase 5 additions

```
Homepage + services
  → /industries/roofing
  → /industries/hvac
  → /industries/remodeling

Each industry page
  → /services/contractor-web-design
  → /services/website-development
  → /services/website-redesign
  → /services/hosting-maintenance
  → /#contact
  → later educational examples where relevant
```

### Phase 6 additions

```
Educational resources
  → relevant commercial service pages
  → homepage
  → /#contact when helpful

Commercial pages
  → matching educational resources with descriptive anchors
```

### Anchor text guidance

Prefer natural descriptive anchors, for example:

- Custom website design
- Website development services
- Professional website redesign services
- Website hosting and maintenance
- Roofing website design (only after Phase 5)

Avoid repetitive exact-match spam and bare “click here”.

---

## 8. METADATA TEMPLATE RULES (FOR PHASE 2+)

| Field | Guideline |
|---|---|
| Title | Prefer 50–60 characters; use mapping suggestions; verify counts |
| Meta description | Prefer 140–155 characters; slightly outside is acceptable if wording is better |
| H1 | One clear H1 owning the page primary topic |
| Brand suffix | Root template appends ` \| EndlesslyGreene` for page `metadata.title` strings that are not full titles — avoid double-branding |
| Canonical | Keep path-only `alternates.canonical`; resolved via `metadataBase` |

### Known homepage metadata plan (Phase 2)

| Field | Planned value | Notes |
|---|---|---|
| Title | Premium Contractor Website Design \| EndlesslyGreene | 51 characters — within range |
| H1 | Premium Website Design for Contractors | Owns contractor website design intent |
| Description | Trim mapping suggestion to ≤155 chars while keeping contractor + roofing/HVAC/remodeling relevance | Mapping draft is 160 chars |

### Service metadata plan (Phase 3)

Use the suggested titles, H1s, and descriptions from `KEYWORD_MAPPING.md` sections 4–7, verifying character counts at implementation time.

Because interior pages set `metadata.title` to the short title and the root layout applies `| EndlesslyGreene`, implementers must choose either:

1. Short title segment that becomes correct after the template, or  
2. Full title with template bypass if needed.

Do not produce titles like `… \| EndlesslyGreene \| EndlesslyGreene`.

---

## 9. CONTENT DEPTH TARGETS (REMINDER FOR LATER PHASES)

| Page | Target visible main-content words |
|---|---|
| Homepage | 700–800 |
| Service pages | 650–1,000 |
| Industry pages | 850–1,100 |
| Educational resources | 700–1,200 where useful |

Exclude nav, footer, metadata, structured data, and hidden text.

Do not add filler.

---

## 10. BRAND AND DESIGN CONSTRAINTS (CARRIED FORWARD)

Preserve:

- Dark premium aesthetic
- Green accent system
- Outfit + Syne typography
- Hero device presentation
- Purposeful Motion animations
- Work section device/iframe presentations
- Single primary CTA destination

Do not introduce generic agency templates or competing conversion widgets.

---

## 11. STRUCTURED DATA NOTES (PHASE 4 — NOT NOW)

Recorded for later; not modified in Phase 1:

1. Global homepage `WebPage` entity currently appears sitewide via root `JsonLd`.
2. Organization `makesOffer` omits website redesign.
3. FAQPage markup only after visible FAQ content exists.
4. Validate with Schema.org and Google Rich Results after changes.

---

## 12. IMPLEMENTATION SEQUENCE (RECONFIRMED)

1. **Phase 2** — Homepage optimization only.  
2. **Phase 3** — Four existing service pages.  
3. **Phase 4** — Structured data corrections.  
4. **Phase 5** — Create roofing, HVAC, remodeling.  
5. **Phase 6** — Best Contractor Websites + Redesign Cost (then remaining guides).  
6. Later — Construction expansion only if approved; mobile/a11y/performance passes; monitoring.

---

## 13. DECISIONS REQUIRING OWNER APPROVAL

Phase 1 can proceed into Phase 2 with the locks above. The following still need explicit owner calls when relevant:

| Decision | Recommendation | Needed by |
|---|---|---|
| Keep plumbing & landscaping pages live | Yes — retain | Already assumed |
| Expand `/industries/construction` for construction website design | No for now | Before any construction rewrite |
| Homepage H1 change from brand line to keyword-aligned H1 | Yes — use mapping H1; keep premium tone | Phase 2 |
| Add FAQ block to homepage | Yes | Phase 2 |
| Link homepage service cards to `/services/*` | Yes | Phase 2 |
| Mention roofing/HVAC/remodeling on homepage before industry URLs exist | Yes in copy; no links until Phase 5 | Phase 2 |
| Authorized before/after visual on homepage | Only if owner supplies/approves asset | Phase 2 optional |
| Proposed educational URL slugs above | Use as defaults unless owner prefers different paths | Phase 6 |

---

## 14. PHASE 2 READINESS CHECKLIST

- [x] Existing routes audited  
- [x] Keyword ownership locked  
- [x] Service URLs preserved  
- [x] Future industry/educational routes proposed  
- [x] Internal linking rules defined (no links to missing pages)  
- [x] Primary CTA locked  
- [x] Brand constraints restated  
- [ ] Owner authorization to begin Phase 2 homepage implementation  

---

## 15. PHASE 1 REPORT SUMMARY

| Item | Result |
|---|---|
| Files changed | `docs/seo/PHASE_1_ARCHITECTURE.md` (this document only) |
| Website source changed | None |
| Pages created | None |
| URLs changed | None |
| Dependencies installed | None |
| Merged / deployed | No |

Phase 1 complete.
