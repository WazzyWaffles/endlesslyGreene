# Legal / privacy review flags (internal)

Not published on the site. Resolve before treating legal pages as final or
enforcing Content-Security-Policy (currently Report-Only).

| Item | Status | Note |
| --- | --- | --- |
| Governing law / jurisdiction | Unspecified | Omitted from Terms pending confirmation. Do not invent a clause. |
| Physical / mailing address | Omitted | No residential address on the site. Confirm whether any market you target requires an imprint-style address or similar disclosure. |
| Business registration | Unregistered brand | Copy states independently operated, unregistered web design brand. Revisit if you form an entity or register a DBA. |
| Effective date | Set for publish | `LEGAL_EFFECTIVE_DATE_DISPLAY` = December 6, 2026. Update if the production publish day differs. |
| Inquiry form backend | Not live | Privacy discloses UI-only form behavior. Update when a real submission path exists. |
| Counsel review | Not done | These drafts are practical website terms/privacy, not a substitute for legal advice. |
| Analytics / GTM | Consent-gated | GTM → GA4 only after Accept. Confirm GA4 retention, data sharing, and IP anonymization settings in Google Admin match the Privacy Policy. |
| Meta Pixel / ads | Postponed | `ADVERTISING_TRACKING_ENABLED = false`. CSP Report-Only already allowlists Meta domains for a future enablement; do not install Pixel or open ads UI until privacy/terms are updated and counsel (if any) is comfortable. |
| Cookie / consent UX | Implemented | Accept / Reject / Customize; advertising category hidden while Meta is postponed. Confirm this meets the jurisdictions you actually market into. |
| CSP enforcement | Report-Only | `Content-Security-Policy-Report-Only` is live in config. Review browser/console reports (or a report endpoint, if added) under consented tracking before renaming to enforcing `Content-Security-Policy`. |
| Children / COPPA | Stated under 13 | Policy says site is not directed to children under 13. No age-gating product exists. |
| International transfers | Not detailed | Hosting (Vercel) and Google may process data outside the visitor’s country. Expand only after confirming markets and legal posture. |

## Before publishing

1. Confirm contact email `info@endlesslygreene.com` is monitored.
2. Decide whether a physical address or entity name must appear for your markets.
3. Keep Meta Pixel off until intentionally launched and disclosed.
4. After deploy: verify HTTPS, HSTS, and that `/prototypes` and `/screen` return 404 on production.
5. After consented GTM traffic: review CSP Report-Only violations, then enforce CSP if clean.
6. Have a lawyer review Privacy + Terms if you want formal compliance claims — this repo does not claim GDPR/CCPA certification or similar.
