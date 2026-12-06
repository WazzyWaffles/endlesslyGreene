"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  applyPrivacySignals,
  createConsentRecord,
  DEFAULT_CONSENT,
  hasAnalyticsConsent,
  initConsentDefaults,
  isTrackingConfigured,
  readStoredConsent,
  revokeAnalyticsSideEffects,
  setRuntimeConsent,
  updateConsentMode,
  writeStoredConsent,
  type ConsentCategories,
  type ConsentRecord,
} from "../../../lib/tracking";

type ConsentContextValue = {
  ready: boolean;
  consent: ConsentRecord;
  preferencesOpen: boolean;
  openPreferences: () => void;
  closePreferences: () => void;
  acceptAll: () => void;
  rejectAll: () => void;
  savePreferences: (categories: Pick<ConsentCategories, "analytics">) => void;
  /** Option B: GTM loads only when analytics consent is granted. */
  trackingAllowed: boolean;
};

const ConsentContext = createContext<ConsentContextValue | null>(null);

function undecidedRecord(): ConsentRecord {
  return createConsentRecord(DEFAULT_CONSENT, false);
}

export function ConsentProvider({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false);
  const [consent, setConsent] = useState<ConsentRecord>(undecidedRecord);
  const [preferencesOpen, setPreferencesOpen] = useState(false);
  const configured = isTrackingConfigured();

  useEffect(() => {
    if (!configured) {
      setReady(true);
      return;
    }

    initConsentDefaults();
    const stored = readStoredConsent();
    if (stored?.decided) {
      const next = createConsentRecord(
        applyPrivacySignals({
          analytics: stored.analytics,
          advertising: false,
        }),
        true,
      );
      setConsent(next);
      setRuntimeConsent(next);
      updateConsentMode(next);
    } else {
      setRuntimeConsent(null);
      setConsent(undecidedRecord());
    }
    setReady(true);
  }, [configured]);

  const persist = useCallback(
    (analytics: boolean) => {
      const record = createConsentRecord(
        applyPrivacySignals({ analytics, advertising: false }),
        true,
      );
      const previouslyAllowed = hasAnalyticsConsent(consent);
      writeStoredConsent(record);
      setConsent(record);
      setRuntimeConsent(record);

      if (configured) {
        if (record.analytics) {
          updateConsentMode(record);
        } else if (previouslyAllowed || consent.decided) {
          revokeAnalyticsSideEffects();
        } else {
          updateConsentMode(record);
        }
      }
      setPreferencesOpen(false);
    },
    [configured, consent],
  );

  const acceptAll = useCallback(() => {
    persist(true);
  }, [persist]);

  const rejectAll = useCallback(() => {
    persist(false);
  }, [persist]);

  const savePreferences = useCallback(
    (categories: Pick<ConsentCategories, "analytics">) => {
      persist(Boolean(categories.analytics));
    },
    [persist],
  );

  const value = useMemo<ConsentContextValue>(
    () => ({
      ready,
      consent,
      preferencesOpen,
      openPreferences: () => setPreferencesOpen(true),
      closePreferences: () => setPreferencesOpen(false),
      acceptAll,
      rejectAll,
      savePreferences,
      trackingAllowed:
        configured && consent.decided && hasAnalyticsConsent(consent),
    }),
    [
      ready,
      consent,
      preferencesOpen,
      acceptAll,
      rejectAll,
      savePreferences,
      configured,
    ],
  );

  return (
    <ConsentContext.Provider value={value}>{children}</ConsentContext.Provider>
  );
}

export function useConsent(): ConsentContextValue {
  const ctx = useContext(ConsentContext);
  if (!ctx) {
    throw new Error("useConsent must be used within ConsentProvider");
  }
  return ctx;
}
