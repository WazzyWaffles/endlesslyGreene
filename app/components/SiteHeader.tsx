"use client";

import { trackContactClick } from "../../lib/tracking";
import styles from "../home.module.css";

const links = [
  ["Work", "#work"],
  ["Services", "#services"],
  ["About", "#about"],
  ["Contact", "#contact"],
] as const;

/**
 * Plain anchors avoid Motion hydration mismatches on the header.
 * Hover motion stays in CSS (see .nav a / .navButton in home.module.css).
 */
export function SiteHeader() {
  return (
    <header className={styles.nav}>
      <a className={styles.logo} href="#top" aria-label="EndlesslyGreene home">
        <span className={styles.logoMark} aria-hidden="true">
          <svg viewBox="0 0 32 32" aria-hidden="true" focusable="false">
            <path d="M4 8h10M14 8 9 4M14 8 9 12" />
            <path d="M28 24H18M18 24l5 4M18 24l5-4" />
          </svg>
        </span>
        <span>EndlesslyGreene</span>
      </a>
      <nav aria-label="Primary">
        {links.map(([label, href]) => (
          <a
            key={href}
            href={href}
            onClick={() => {
              if (href === "#contact") {
                trackContactClick({ contact_location: "header_nav" });
              }
            }}
          >
            {label}
          </a>
        ))}
      </nav>
      <a
        className={styles.navButton}
        href="#contact"
        onClick={() => {
          trackContactClick({ contact_location: "header_button" });
        }}
      >
        Contact
      </a>
    </header>
  );
}
