# Phase 10 — Monitoring Plan

Date: December 10, 2026  
Status: Ready for post-deploy execution  
Depends on: approved production deploy of Phases 2–9 work

## Primary business KPI

Qualified contractor inquiries (contact form / email conversations that fit ideal customers).

Search traffic and audit scores are secondary.

## Week 1 after deploy

1. Confirm production HTML matches `dev` for `/`, one service, one industry, one new resource  
2. Fetch `https://www.endlesslygreene.com/robots.txt` and `/sitemap.xml`  
3. Submit / resubmit sitemap in Google Search Console  
4. Request indexing for homepage + four service URLs + three industry URLs (optional)  
5. Validate JSON-LD with Schema.org / Rich Results on homepage  

## Weeks 2–6

| Source | Watch |
|---|---|
| Search Console | Impressions, clicks, queries for contractor website design, service, industry terms |
| Search Console | Coverage / indexing of new URLs |
| Search Console | Core Web Vitals (field), if available |
| Analytics (GTM/GA4) | Contact CTA clicks, form submits, portfolio engagement |
| Manual | Spot-check AEO-style queries periodically; record real citations if observed |

## Query themes to sample

- contractor website design / web design for contractors  
- roofing website design / HVAC website design / remodeling website design  
- website redesign cost / best contractor websites  
- website maintenance / hosting phrasing  

## Do not

- Invent an “AEO score”  
- Promise AI Overview placement  
- Buy manipulative links  
- Change URLs without a migration plan  

## Escalation triggers

- Sharp indexing drop on previously healthy URLs  
- CWV “poor” on mobile for homepage with clear INP regression after deploy  
- Contact conversion collapse with stable traffic  

Document findings in Search Console notes or a dated addendum under `docs/seo/`.
