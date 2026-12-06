import { isTrackingConfigured } from "./config";
import {
  hasAnalyticsConsent,
  readStoredConsent,
  toConsentMode,
} from "./consent";
import type { ConsentCategories, DataLayerEvent, TrackingParams } from "./types";

/** In-memory mirror of decided consent for sync event gating. */
let runtimeConsent: ConsentCategories | null = null;

export function setRuntimeConsent(categories: ConsentCategories | null): void {
  runtimeConsent = categories;
}

function mayPushMeasurement(): boolean {
  if (!isTrackingConfigured()) return false;
  if (runtimeConsent) return hasAnalyticsConsent(runtimeConsent);
  const stored = readStoredConsent();
  if (!stored?.decided) return false;
  return hasAnalyticsConsent(stored);
}

const PII_KEY_PATTERN =
  /(name|email|phone|tel|mobile|address|message|password|ssn|dob|first_name|last_name|full_name|user_name)/i;

/** Keys cleared on every event so prior params do not leak across events. */
const DATA_LAYER_PARAM_KEYS = [
  "event_id",
  "page_path",
  "page_title",
  "page_location",
  "cta_id",
  "cta_location",
  "project_id",
  "project_name",
  "contact_location",
  "scroll_percent",
  "engagement_type",
] as const;

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    __egConsentDefaults?: boolean;
  }
}

function ensureDataLayer(): unknown[] {
  if (typeof window === "undefined") return [];
  window.dataLayer = window.dataLayer || [];
  return window.dataLayer;
}

/**
 * Minimal gtag shim. Matches Google's `dataLayer.push(arguments)` shape so
 * Consent Mode commands are understood when GTM hydrates.
 */
export function ensureGtagShim(): void {
  if (typeof window === "undefined") return;
  ensureDataLayer();
  if (!window.gtag) {
    window.gtag = function gtag() {
      // Intentionally classic `arguments` for GTM compatibility.
      // eslint-disable-next-line prefer-rest-params
      window.dataLayer!.push(arguments as unknown as Record<string, unknown>);
    };
  }
}

function gtag(...args: unknown[]): void {
  ensureGtagShim();
  window.gtag!(...args);
}

function sanitizeParams(params?: TrackingParams): TrackingParams {
  if (!params) return {};
  const clean: TrackingParams = {};
  for (const [key, value] of Object.entries(params)) {
    if (value === undefined) continue;
    if (PII_KEY_PATTERN.test(key)) continue;
    if (typeof value === "string" && value.includes("@")) continue;
    clean[key] = value;
  }
  return clean;
}

function clearedParamBag(): Record<string, null> {
  const cleared: Record<string, null> = {};
  for (const key of DATA_LAYER_PARAM_KEYS) {
    cleared[key] = null;
  }
  return cleared;
}

export function pushToDataLayer(payload: Record<string, unknown>): void {
  if (typeof window === "undefined") return;
  ensureDataLayer().push(payload);
}

export function initConsentDefaults(): void {
  if (typeof window === "undefined") return;
  if (window.__egConsentDefaults) return;
  window.__egConsentDefaults = true;

  ensureGtagShim();
  const mode = toConsentMode({ analytics: false, advertising: false });
  gtag("consent", "default", {
    ...mode,
    wait_for_update: 500,
  });
}

export function updateConsentMode(categories: ConsentCategories): void {
  if (typeof window === "undefined") return;
  ensureGtagShim();
  const mode = toConsentMode(categories);
  gtag("consent", "update", mode);
  pushToDataLayer({
    event: "eg_consent_update",
    analytics_storage: mode.analytics_storage,
    ad_storage: mode.ad_storage,
    ad_user_data: mode.ad_user_data,
    ad_personalization: mode.ad_personalization,
  });
}

/**
 * Best-effort cleanup when analytics consent is withdrawn.
 * Consent Mode denial is the primary stop; cookie clearing helps GA stop.
 */
export function revokeAnalyticsSideEffects(): void {
  if (typeof window === "undefined" || typeof document === "undefined") return;

  setRuntimeConsent({ analytics: false, advertising: false });
  updateConsentMode({ analytics: false, advertising: false });

  const cookies = document.cookie ? document.cookie.split(";") : [];
  for (const part of cookies) {
    const name = part.split("=")[0]?.trim();
    if (!name) continue;
    if (
      name === "_ga" ||
      name.startsWith("_ga_") ||
      name === "_gid" ||
      name === "_gat" ||
      name.startsWith("_gcl")
    ) {
      document.cookie = `${name}=; Max-Age=0; path=/; SameSite=Lax`;
      document.cookie = `${name}=; Max-Age=0; path=/; domain=${window.location.hostname}; SameSite=Lax`;
    }
  }
}

/**
 * Push a named website event. No-ops without production GTM config or
 * analytics consent. Clears known prior params to avoid stale carry-over.
 */
export function pushEvent(
  event: string,
  params?: TrackingParams,
  options?: { requireConfigured?: boolean; requireConsent?: boolean },
): void {
  if (typeof window === "undefined") return;
  const requireConfigured = options?.requireConfigured !== false;
  const requireConsent = options?.requireConsent !== false;
  if (requireConfigured && !isTrackingConfigured()) return;
  if (requireConsent && !mayPushMeasurement()) return;

  const payload: DataLayerEvent = {
    ...clearedParamBag(),
    event,
    ...sanitizeParams(params),
  } as DataLayerEvent;
  pushToDataLayer(payload as unknown as Record<string, unknown>);
}
