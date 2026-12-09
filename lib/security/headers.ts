/**
 * Production security headers for EndlesslyGreene (Vercel / Next.js).
 *
 * CSP is Report-Only until violations are reviewed in production with
 * consented GTM → GA4 (and later Meta Pixel) traffic. Other headers enforce.
 *
 * Do not weaken frame, MIME, or transport protections to accommodate tags.
 */

/** Enforce immediately — independent of CSP. */
export const ENFORCED_SECURITY_HEADERS: { key: string; value: string }[] = [
  {
    key: "Strict-Transport-Security",
    // Vercel terminates TLS; HSTS locks HTTPS for browsers that have visited.
    value: "max-age=63072000; includeSubDomains; preload",
  },
  {
    key: "X-Content-Type-Options",
    value: "nosniff",
  },
  // X-Frame-Options is set per-route in next.config.ts so /embed can be
  // SAMEORIGIN while the rest of the site stays DENY.
  {
    key: "Referrer-Policy",
    value: "strict-origin-when-cross-origin",
  },
  {
    key: "Permissions-Policy",
    value: [
      "accelerometer=()",
      "camera=()",
      "geolocation=()",
      "gyroscope=()",
      "microphone=()",
      "payment=()",
      "usb=()",
      "interest-cohort=()",
    ].join(", "),
  },
  {
    key: "Cross-Origin-Opener-Policy",
    value: "same-origin",
  },
  {
    key: "X-DNS-Prefetch-Control",
    value: "on",
  },
];

/**
 * CSP allowlist sized for:
 * - Next.js App Router (inline bootstraps, self-hosted next/font)
 * - Google Tag Manager + GA4 (after consent)
 * - Meta Pixel domains (approved; not installed while postponed)
 * - Local images under /public (devices, concepts, brand, icons)
 *
 * Report-Only: browsers report violations without blocking.
 * Switch header name to Content-Security-Policy after a clean report window.
 */
export function buildContentSecurityPolicy(): string {
  const directives: string[] = [
    "default-src 'self'",
    // GTM bootstrap is inline; GTM historically needs eval in some containers.
    [
      "script-src",
      "'self'",
      "'unsafe-inline'",
      "'unsafe-eval'",
      "https://www.googletagmanager.com",
      "https://tagmanager.google.com",
      "https://www.google-analytics.com",
      "https://ssl.google-analytics.com",
      "https://connect.facebook.net",
    ].join(" "),
    [
      "style-src",
      "'self'",
      "'unsafe-inline'",
      "https://fonts.googleapis.com",
      "https://www.googletagmanager.com",
      "https://tagmanager.google.com",
    ].join(" "),
    [
      "img-src",
      "'self'",
      "data:",
      "blob:",
      "https://www.googletagmanager.com",
      "https://*.googletagmanager.com",
      "https://www.google-analytics.com",
      "https://*.google-analytics.com",
      "https://www.google.com",
      "https://*.g.doubleclick.net",
      "https://www.facebook.com",
      "https://*.facebook.com",
      "https://connect.facebook.net",
    ].join(" "),
    // next/font self-hosts; keep Google Fonts hosts for Tag Assistant / future CSS.
    "font-src 'self' data: https://fonts.gstatic.com",
    [
      "connect-src",
      "'self'",
      "https://www.google-analytics.com",
      "https://*.google-analytics.com",
      "https://analytics.google.com",
      "https://*.analytics.google.com",
      "https://www.googletagmanager.com",
      "https://*.googletagmanager.com",
      "https://stats.g.doubleclick.net",
      "https://*.g.doubleclick.net",
      "https://www.facebook.com",
      "https://*.facebook.com",
      "https://connect.facebook.net",
    ].join(" "),
    [
      "frame-src",
      "'self'",
      "https://www.googletagmanager.com",
      "https://td.doubleclick.net",
      "https://www.facebook.com",
      "https://*.facebook.com",
    ].join(" "),
    "worker-src 'self' blob:",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'",
    "upgrade-insecure-requests",
  ];

  return directives.join("; ");
}

export const CSP_REPORT_ONLY_HEADER = {
  key: "Content-Security-Policy-Report-Only",
  value: buildContentSecurityPolicy(),
} as const;
