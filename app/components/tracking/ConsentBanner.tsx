"use client";

import Link from "next/link";
import { useEffect, useId, useState } from "react";
import { isTrackingConfigured } from "../../../lib/tracking";
import { useConsent } from "./ConsentContext";
import styles from "./consent.module.css";

export function ConsentBanner() {
  const {
    ready,
    consent,
    preferencesOpen,
    openPreferences,
    closePreferences,
    acceptAll,
    rejectAll,
    savePreferences,
  } = useConsent();
  const configured = isTrackingConfigured();
  const titleId = useId();
  const [analyticsDraft, setAnalyticsDraft] = useState(false);

  useEffect(() => {
    if (preferencesOpen) {
      setAnalyticsDraft(consent.analytics);
    }
  }, [preferencesOpen, consent.analytics]);

  if (!configured || !ready) return null;

  const showBanner = !consent.decided && !preferencesOpen;

  return (
    <>
      {showBanner ? (
        <div
          className={styles.banner}
          role="dialog"
          aria-modal="false"
          aria-labelledby={titleId}
        >
          <p className={styles.bannerTitle} id={titleId}>
            Analytics cookies
          </p>
          <p className={styles.bannerText}>
            We use Google Analytics through Google Tag Manager to understand how
            this site is used. Analytics loads only if you accept. See our{" "}
            <Link href="/privacy">Privacy Policy</Link> for details.
          </p>
          <div className={styles.actions}>
            <button
              type="button"
              className={styles.primaryBtn}
              onClick={acceptAll}
            >
              Accept all
            </button>
            <button
              type="button"
              className={styles.rejectBtn}
              onClick={rejectAll}
            >
              Reject all
            </button>
            <button
              type="button"
              className={styles.ghostBtn}
              onClick={openPreferences}
            >
              Customize
            </button>
          </div>
        </div>
      ) : null}

      {preferencesOpen ? (
        <div
          className={styles.dialogBackdrop}
          role="presentation"
          onClick={closePreferences}
        >
          <div
            className={styles.dialog}
            role="dialog"
            aria-modal="true"
            aria-labelledby={`${titleId}-prefs`}
            onClick={(event) => event.stopPropagation()}
          >
            <h2 id={`${titleId}-prefs`}>Cookie preferences</h2>
            <p>
              Essential site function always runs. Optional analytics measurement
              loads through Google Tag Manager only when enabled below.
              Advertising cookies are not used at this time.
            </p>
            <div className={styles.toggles}>
              <div className={styles.toggleRow}>
                <span>
                  <strong>Essential</strong>
                  <span>Required for basic site operation and remembering this choice.</span>
                </span>
                <input type="checkbox" checked disabled aria-label="Essential cookies always on" />
              </div>
              <label className={styles.toggleRow}>
                <span>
                  <strong>Analytics</strong>
                  <span>
                    Google Analytics 4 via Google Tag Manager — aggregated
                    traffic and engagement.
                  </span>
                </span>
                <input
                  type="checkbox"
                  checked={analyticsDraft}
                  onChange={(event) => setAnalyticsDraft(event.target.checked)}
                />
              </label>
            </div>
            <div className={styles.actions}>
              <button
                type="button"
                className={styles.primaryBtn}
                onClick={() => savePreferences({ analytics: analyticsDraft })}
              >
                Save preferences
              </button>
              <button
                type="button"
                className={styles.rejectBtn}
                onClick={rejectAll}
              >
                Reject all
              </button>
              <button
                type="button"
                className={styles.ghostBtn}
                onClick={closePreferences}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
