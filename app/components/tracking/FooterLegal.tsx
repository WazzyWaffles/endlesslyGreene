"use client";

import Link from "next/link";
import { isTrackingConfigured } from "../../../lib/tracking";
import { useConsent } from "./ConsentContext";
import styles from "./consent.module.css";

/** Compact legal + preference links for the existing footer. */
export function FooterLegal() {
  const configured = isTrackingConfigured();
  const { openPreferences } = useConsent();

  return (
    <nav className={styles.footerLinks} aria-label="Legal">
      <Link href="/privacy">Privacy</Link>
      <Link href="/terms">Terms</Link>
      {configured ? (
        <button type="button" onClick={openPreferences}>
          Cookie preferences
        </button>
      ) : null}
    </nav>
  );
}
