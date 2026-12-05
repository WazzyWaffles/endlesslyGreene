# Project status

Last updated: 5 December 2026.

Phase 1 and Phase 2 research is complete. No website has been designed or built. Nothing has been pushed, deployed, or pointed at endlesslygreene.com.

## Current state

The public site at https://endlesslygreene.com is a one-page HighLevel funnel selling estimate-ready leads. This workspace is not a git repository and does not contain that site’s source. The only pre-existing file is `GITHUB_ISSUES_GUIDE.md`. Original logo, photography, and icons were saved under `brand-assets/` for the record.

GitHub issue tracking has not started. There is no remote. Do not create issues until an owner and private repository are named.

## Approved

Nothing in the new website direction is approved yet.

## Completed

- Inspected the live homepage, its computed colors, metadata, assets, and DNS.
- Saved the original logo and page images.
- Reviewed Basement, Linear, Metalab, Hook Agency, Vercel, Stripe, and current contractor-website pricing pages.
- Wrote `BRAND_AUDIT.md` and `COMPETITOR_RESEARCH.md`.

## Recommended, not approved

### Repositioning

Sell website design, hosting, and maintenance to American contractors and home-service businesses. Retire lead-generation offers, the 30-day guarantee, and advertising claims. Do not replace the wordmark.

### Dark direction

Keep the proposed near-black green surfaces. Replace the suggested mint accent `#68E99A` with the verified lime and leaf greens. Use near-black text on lime buttons. Knock the white plate out of the logo before it is placed on a dark header. Retire the tagline from the header lockup unless it is explicitly kept.

### Sitemap

Public navigation: Our Work, Services, Pricing, How It Works, and Get My Website.

Public pages also include About, FAQ, Blog, Contact, Privacy, and Terms, reached from the footer. Customer routes for preview, checkout, onboarding, and support stay out of the main navigation. Private prospect URLs are unguessable and not indexed.

### Stack

Next.js with TypeScript on Vercel. Tailwind with CSS variables for tokens. MDX in the repository for articles and legal drafts. Neon Postgres and Drizzle for prospects, orders, agreements, onboarding, and support. Vercel Blob for screenshots and uploads. Stripe Checkout in test mode, with prices read only on the server. No customer account before a person can review an offer.

### First build, after approval

Brand system, homepage, services, portfolio, pricing structure with unpublished prices, how it works, FAQ, contact, and a private prospect page. Payments, onboarding, and email wait for approved terms.

## Do not do yet

- Do not change DNS, MX, SPF, or the Zoho verification record.
- Do not turn off the HighLevel site.
- Do not create a public repository or deploy a preview.
- Do not publish prices, guarantees, testimonials, or legal text.
- Do not enable live Stripe charges.

## Open decisions

1. Confirm the repositioning from lead generation to websites only.
2. Approve the logo treatment: keep the wordmark and arrows, remove the white plate, and drop the tagline from the header.
3. Approve the revised palette in `BRAND_AUDIT.md`.
4. Choose a typeface budget: Familjen Grotesk at no license cost, or a paid grotesque.
5. Name the public contact email and telephone number, if any may be shown.
6. Confirm the legal business name. The site says both EndlesslyGreene and Endlessly Greene Agency.
7. Say whether any completed client website may be shown, or whether launch work must be labeled concepts.
8. Say whether Facebook, Instagram, and LinkedIn should appear. Only the Linktree listing was verified.
9. Name the GitHub owner and private repository when implementation is allowed.
10. Confirm that Google Workspace mail on this domain must be preserved. Mailbox names were not visible.
11. Defer pricing, ownership, cancellation, and zero-upfront eligibility until a later approval.

## Infrastructure found

| Item | Finding |
| --- | --- |
| Nameservers | `ns-cloud-a1` through `ns-cloud-a4.googledomains.com` |
| Website address | `162.159.140.166` (Cloudflare) |
| Application | HighLevel / LeadConnector, region header `us` |
| Primary mail | Google Workspace. MX priority 1 is `aspmx.l.google.com` |
| SPF | `v=spf1 include:_spf.google.com ~all` |
| Also present | Zoho MX records and a Zoho verification TXT record |
| Repository | None |
| Expected new hosting | Vercel. Pro is listed at $20 per month on vercel.com as of this review, plus usage |
| Database | Neon Postgres. Confirm the current plan price before subscribing |
| Files | Vercel Blob, usage-priced |
| Payments | Stripe test mode. Standard processing fees apply only after live mode is approved |
| Email sending | Not selected. Transactional mail stays off until a provider and templates are approved |
