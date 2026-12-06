# Tracking guide (GTM · GA4)

EndlesslyGreene uses **Google Tag Manager** as the only client-side tag loader. GA4 is configured inside GTM. Meta Pixel is **postponed** and must not be installed in the app or required in GTM yet.

**Activation:** valid `NEXT_PUBLIC_GTM_ID` + Vercel **production** + visitor **Accept** (analytics consent). Option B: `gtm.js` loads only after analytics consent.

Do not hardcode container or measurement IDs in the repo.

---

## Connect GTM

1. Create a Web container; copy `GTM-XXXXXXX`.
2. Vercel → Production only: `NEXT_PUBLIC_GTM_ID`.
3. Redeploy production. Keep the variable off Preview/Development.
4. In GTM, require `analytics_storage` = granted for GA4 tags.

Tag Assistant will not see GTM until the visitor accepts analytics (by design).

---

## Configure GA4 (via GTM)

1. GA4 Configuration tag with your Measurement ID.
2. Trigger after consent / when `analytics_storage` is granted.
3. Prefer Custom Event triggers for site `dataLayer` events.
4. Avoid duplicate page_view/scroll: either use site events **or** GA4 Enhanced Measurement for those, not both.

| dataLayer `event` | Suggested GA4 mapping |
| --- | --- |
| `page_view` | `page_view` (if not using automatic page_view) |
| `portfolio_cta_click` | custom or `select_content` |
| `portfolio_project_view` | custom or `view_item` |
| `contact_click` | custom `contact_click` (not `generate_lead`) |
| `scroll_engagement` | custom or `scroll` |
| `inquiry_submit_success` | `generate_lead` — only when a real form backend exists |

---

## Consent

- Banner: **Accept all** / **Reject all** (equal prominence) / **Customize**
- Category shown: **Analytics** only (Essential always on)
- Advertising UI hidden; `advertising` forced false while Meta is postponed
- Footer: Privacy · Terms · Cookie preferences
- Storage: `eg_consent_v1`
- Withdraw: Consent Mode denied + best-effort GA cookie clear; custom events stop

---

## dataLayer notes

- Events clear known prior params before each push (no stale carry-over).
- No PII in event parameters.
- Contact clicks are not leads.

---

## Env vars

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_GTM_ID` | GTM container (`GTM-…`). Empty/invalid → inactive |
| `NEXT_PUBLIC_VERCEL_ENV` | Must be `production` (set by Vercel) |

---

## Verify

1. Production deploy with GTM ID.
2. Clean profile → banner; Network has **no** `gtm.js` until Accept.
3. Accept → `gtm.js` loads; GTM Preview / GA4 DebugView work.
4. Reject or revoke → Consent Mode denied; analytics should stop.
5. Confirm no Meta Pixel / `fbevents.js` on the site.
