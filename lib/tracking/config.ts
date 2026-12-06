/**
 * Tracking configuration and environment gates.
 * Never invent or hardcode a container ID.
 */

const GTM_ID_PATTERN = /^GTM-[A-Z0-9]+$/i;

/**
 * Returns a validated GTM container ID, or null when unset/invalid.
 * Tracking must stay inactive when this returns null.
 */
export function getGtmId(): string | null {
  const raw = process.env.NEXT_PUBLIC_GTM_ID?.trim();
  if (!raw) return null;
  if (!GTM_ID_PATTERN.test(raw)) return null;
  return raw.toUpperCase();
}

/**
 * Production-only gate. Preview, development, and local builds stay inactive
 * so they never pollute production analytics.
 *
 * Prefers NEXT_PUBLIC_VERCEL_ENV (available in the browser on Vercel).
 */
export function isTrackingEnvironment(): boolean {
  const publicEnv = process.env.NEXT_PUBLIC_VERCEL_ENV;
  if (publicEnv !== undefined && publicEnv !== "") {
    return publicEnv === "production";
  }
  return process.env.VERCEL_ENV === "production";
}

/** True when a valid GTM ID is configured and the runtime is production. */
export function isTrackingConfigured(): boolean {
  return Boolean(getGtmId()) && isTrackingEnvironment();
}
