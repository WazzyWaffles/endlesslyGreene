"use client";

import { isTrackingConfigured } from "../../../lib/tracking";
import { useConsent } from "./ConsentContext";
import styles from "./consent.module.css";

export function CookiePreferencesButton() {
  const configured = isTrackingConfigured();
  const { openPreferences } = useConsent();

  if (!configured) {
    return (
      <span style={{ color: "#8ea094", fontSize: "0.88rem" }}>
        Cookie preferences appear on the live production site once Google Tag
        Manager is configured.
      </span>
    );
  }

  return (
    <button type="button" className={styles.secondaryBtn} onClick={openPreferences}>
      Cookie preferences
    </button>
  );
}
