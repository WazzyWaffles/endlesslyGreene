/**
 * Shared tracking types. Event payloads must never include names, emails,
 * telephone numbers, form field values, or other sensitive customer data.
 */

export type ConsentCategories = {
  /** Nonessential measurement (GA4 via GTM). */
  analytics: boolean;
  /** Advertising / remarketing (Meta Pixel via GTM). */
  advertising: boolean;
};

export type ConsentRecord = ConsentCategories & {
  /** True once the visitor has accepted, rejected, or saved preferences. */
  decided: boolean;
  updatedAt: string;
};

export type ConsentDecision = "accepted" | "rejected" | "custom";

/** Safe, non-PII parameters allowed on dataLayer pushes. */
export type TrackingParams = {
  event_id?: string;
  page_path?: string;
  page_title?: string;
  page_location?: string;
  cta_id?: string;
  cta_location?: string;
  project_id?: string;
  project_name?: string;
  contact_location?: string;
  scroll_percent?: number;
  engagement_type?: string;
  [key: string]: string | number | boolean | undefined;
};

export type DataLayerEvent = {
  event: string;
} & TrackingParams;

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
    egConsentUpdate?: (consent: ConsentCategories) => void;
  }
}

export {};
