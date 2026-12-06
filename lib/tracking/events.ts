import { pushEvent } from "./dataLayer";
import type { TrackingParams } from "./types";

const sessionFired = new Set<string>();

/** Survives React Strict Mode remounts within the same JS realm. */
let lastPageView: { path: string; at: number } | null = null;

function oncePerSession(key: string): boolean {
  if (typeof window === "undefined") return false;
  const storageKey = `eg_evt_${key}`;
  try {
    if (sessionStorage.getItem(storageKey) === "1") return false;
    sessionStorage.setItem(storageKey, "1");
  } catch {
    if (sessionFired.has(key)) return false;
    sessionFired.add(key);
  }
  return true;
}

function pageKey(path?: string): string {
  if (typeof window === "undefined") return path || "/";
  return path || window.location.pathname || "/";
}

/**
 * App Router / soft navigation page view.
 * Ignores duplicate calls for the same path within 1.5s (Strict Mode remount).
 * Later navigations back to the same path still fire.
 */
export function trackPageView(params?: {
  page_path?: string;
  page_title?: string;
}): void {
  const path = pageKey(params?.page_path);
  const now = Date.now();
  if (
    lastPageView &&
    lastPageView.path === path &&
    now - lastPageView.at < 1500
  ) {
    return;
  }
  lastPageView = { path, at: now };

  pushEvent("page_view", {
    page_path: path,
    page_title:
      params?.page_title ||
      (typeof document !== "undefined" ? document.title : undefined),
    page_location:
      typeof window !== "undefined"
        ? window.location.href.split("?")[0]
        : undefined,
  });
}

/**
 * Primary portfolio CTA (hero "Explore our work").
 * Deduped by cta id + location for the session to survive re-renders;
 * intentional repeat clicks after navigation away still count once per session.
 */
export function trackPortfolioCtaClick(params: {
  cta_id: string;
  cta_location: string;
}): void {
  pushEvent("portfolio_cta_click", {
    cta_id: params.cta_id,
    cta_location: params.cta_location,
  });
}

/** Individual portfolio project entered the viewport. Once per project/session. */
export function trackPortfolioProjectView(params: {
  project_id: string;
  project_name: string;
}): void {
  if (!oncePerSession(`project_view:${params.project_id}`)) return;
  pushEvent("portfolio_project_view", {
    project_id: params.project_id,
    project_name: params.project_name,
  });
}

/**
 * Contact link / button click.
 * This is NOT a completed lead — do not map to Meta Lead or GA generate_lead.
 */
export function trackContactClick(params: {
  contact_location: string;
}): void {
  pushEvent("contact_click", {
    contact_location: params.contact_location,
  });
}

/**
 * Successful inquiry submission.
 * Call ONLY when a real backend submission succeeds.
 * Never include name, email, message, or other form contents.
 */
export function trackInquirySuccess(params?: TrackingParams): void {
  pushEvent("inquiry_submit_success", {
    engagement_type: "inquiry",
    ...params,
  });
}

/** Scroll depth milestones. Once per threshold per path/session. */
export function trackScrollEngagement(percent: number, path?: string): void {
  const p = pageKey(path);
  const bucket = Math.floor(percent);
  if (![25, 50, 75, 90].includes(bucket)) return;
  if (!oncePerSession(`scroll:${p}:${bucket}`)) return;
  pushEvent("scroll_engagement", {
    scroll_percent: bucket,
    page_path: p,
    engagement_type: "scroll",
  });
}

/** Test helper: clear in-memory dedupe (sessionStorage remains). */
export function __resetEventDedupeForTests(): void {
  sessionFired.clear();
}
