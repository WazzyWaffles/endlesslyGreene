export {
  getGtmId,
  isTrackingConfigured,
  isTrackingEnvironment,
} from "./config";
export {
  applyPrivacySignals,
  clearStoredConsent,
  CONSENT_STORAGE_KEY,
  createConsentRecord,
  DEFAULT_CONSENT,
  detectPrivacySignals,
  hasAnalyticsConsent,
  hasNonessentialConsent,
  normalizeConsentCategories,
  readStoredConsent,
  toConsentMode,
  writeStoredConsent,
} from "./consent";
export { ADVERTISING_TRACKING_ENABLED } from "./flags";
export {
  ensureGtagShim,
  initConsentDefaults,
  pushEvent,
  pushToDataLayer,
  revokeAnalyticsSideEffects,
  setRuntimeConsent,
  updateConsentMode,
} from "./dataLayer";
export {
  trackContactClick,
  trackInquirySuccess,
  trackPageView,
  trackPortfolioCtaClick,
  trackPortfolioProjectView,
  trackScrollEngagement,
} from "./events";
export type {
  ConsentCategories,
  ConsentDecision,
  ConsentRecord,
  DataLayerEvent,
  TrackingParams,
} from "./types";
