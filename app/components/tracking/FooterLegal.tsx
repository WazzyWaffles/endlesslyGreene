"use client";

import Link from "next/link";
import { isTrackingConfigured } from "../../../lib/tracking";
import { useConsent } from "./ConsentContext";
import styles from "./consent.module.css";

/** Compact site + legal + preference links for the existing footer. */
export function FooterLegal() {
  const configured = isTrackingConfigured();
  const { openPreferences } = useConsent();

  return (
    <nav className={styles.footerLinks} aria-label="Site">
      <Link href="/services/contractor-web-design">Services</Link>
      <Link href="/industries/plumbing">Industries</Link>
      <Link href="/resources">Resources</Link>
      <Link href="/work/atelier">Work</Link>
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
