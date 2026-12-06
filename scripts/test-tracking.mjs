/**
 * Lightweight assertions for tracking config / consent helpers.
 * Run: node scripts/test-tracking.mjs
 */

import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");
const read = (rel) => fs.readFileSync(path.join(root, rel), "utf8");

const configSrc = read("lib/tracking/config.ts");
const flagsSrc = read("lib/tracking/flags.ts");
const dataLayerSrc = read("lib/tracking/dataLayer.ts");
const consentSrc = read("lib/tracking/consent.ts");
const gtmSrc = read("app/components/tracking/GoogleTagManager.tsx");
const bannerSrc = read("app/components/tracking/ConsentBanner.tsx");
const inquirySrc = read("app/components/Inquiry.tsx");
const privacySrc = read("app/privacy/page.tsx");
const termsSrc = read("app/terms/page.tsx");

assert.match(configSrc, /NEXT_PUBLIC_GTM_ID/);
assert.doesNotMatch(configSrc, /GTM-[A-Z0-9]{4,}/);
assert.match(flagsSrc, /ADVERTISING_TRACKING_ENABLED = false/);
assert.match(dataLayerSrc, /clearedParamBag|DATA_LAYER_PARAM_KEYS/);
assert.match(dataLayerSrc, /revokeAnalyticsSideEffects/);
assert.match(consentSrc, /hasAnalyticsConsent/);
assert.match(gtmSrc, /trackingAllowed/);
assert.doesNotMatch(gtmSrc, /fbevents\.js/);
assert.match(bannerSrc, /Accept all/);
assert.match(bannerSrc, /Reject all/);
assert.doesNotMatch(bannerSrc, /<strong>Advertising<\/strong>/);
assert.match(bannerSrc, /Advertising cookies are not used/);
assert.match(privacySrc, /Google Analytics/);
assert.match(privacySrc, /Google Tag Manager/);
assert.match(termsSrc, /Terms of Use/);
assert.doesNotMatch(termsSrc, /governing law|State of |jurisdiction of/i);
assert.doesNotMatch(
  inquirySrc,
  /onSubmit[\s\S]*trackInquirySuccess/,
);

const GTM_ID_PATTERN = /^GTM-[A-Z0-9]+$/i;
function getGtmId(env) {
  const raw = env?.trim();
  if (!raw) return null;
  if (!GTM_ID_PATTERN.test(raw)) return null;
  return raw.toUpperCase();
}

assert.equal(getGtmId(undefined), null);
assert.equal(getGtmId("G-ABC"), null);
assert.equal(getGtmId("gtm-abc123"), "GTM-ABC123");

console.log("tracking self-check: ok");
