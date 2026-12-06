import { ADVERTISING_TRACKING_ENABLED } from "./flags";
import type { ConsentCategories, ConsentRecord } from "./types";

export const CONSENT_STORAGE_KEY = "eg_consent_v1";

export const DEFAULT_CONSENT: ConsentCategories = {
  analytics: false,
  advertising: false,
};

/** Normalize categories: advertising stays off while Meta is postponed. */
export function normalizeConsentCategories(
  categories: ConsentCategories,
): ConsentCategories {
  return {
    analytics: Boolean(categories.analytics),
    advertising: ADVERTISING_TRACKING_ENABLED
      ? Boolean(categories.advertising)
      : false,
  };
}

export function createConsentRecord(
  categories: ConsentCategories,
  decided = true,
): ConsentRecord {
  const normalized = normalizeConsentCategories(categories);
  return {
    ...normalized,
    decided,
    updatedAt: new Date().toISOString(),
  };
}

export function readStoredConsent(): ConsentRecord | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<ConsentRecord>;
    if (typeof parsed.decided !== "boolean") return null;
    return createConsentRecord(
      {
        analytics: Boolean(parsed.analytics),
        advertising: Boolean(parsed.advertising),
      },
      parsed.decided,
    );
  } catch {
    return null;
  }
}

export function writeStoredConsent(record: ConsentRecord): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(record));
  } catch {
    // Storage may be unavailable (private mode); consent still applies in-memory.
  }
}

export function clearStoredConsent(): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(CONSENT_STORAGE_KEY);
  } catch {
    // ignore
  }
}

/**
 * Global Privacy Control / Do Not Track: treat as advertising opt-out.
 * Analytics remains visitor-controlled.
 */
export function detectPrivacySignals(): { gpc: boolean; dnt: boolean } {
  if (typeof window === "undefined" || typeof navigator === "undefined") {
    return { gpc: false, dnt: false };
  }
  const gpc = Boolean(
    (navigator as Navigator & { globalPrivacyControl?: boolean })
      .globalPrivacyControl,
  );
  const dnt =
    navigator.doNotTrack === "1" ||
    (window as Window & { doNotTrack?: string }).doNotTrack === "1";
  return { gpc, dnt };
}

export function applyPrivacySignals(
  categories: ConsentCategories,
): ConsentCategories {
  const normalized = normalizeConsentCategories(categories);
  const { gpc, dnt } = detectPrivacySignals();
  if (!gpc && !dnt) return normalized;
  return {
    analytics: normalized.analytics,
    advertising: false,
  };
}

/** Consent Mode v2 payload for dataLayer / gtag('consent', ...). */
export function toConsentMode(categories: ConsentCategories) {
  const normalized = normalizeConsentCategories(categories);
  const analytics = normalized.analytics ? "granted" : "denied";
  const advertising = normalized.advertising ? "granted" : "denied";
  return {
    ad_storage: advertising,
    ad_user_data: advertising,
    ad_personalization: advertising,
    analytics_storage: analytics,
    functionality_storage: "granted",
    security_storage: "granted",
    personalization_storage: analytics,
  } as const;
}

/** GTM may load only when analytics consent is granted (Option B). */
export function hasAnalyticsConsent(categories: ConsentCategories): boolean {
  return Boolean(categories.analytics);
}

/** @deprecated Prefer hasAnalyticsConsent while advertising UI is postponed. */
export function hasNonessentialConsent(categories: ConsentCategories): boolean {
  const normalized = normalizeConsentCategories(categories);
  return normalized.analytics || normalized.advertising;
}
