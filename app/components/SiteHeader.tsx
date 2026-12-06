"use client";

import { motion } from "motion/react";
import styles from "../home.module.css";
import { useMotionPreference } from "./useMotionPreference";

const ease = [0.22, 1, 0.36, 1] as const;

const links = [
  ["Work", "#work"],
  ["Services", "#services"],
  ["About", "#about"],
  ["Contact", "#contact"],
];

export function SiteHeader() {
  const { canAnimate } = useMotionPreference();

  return (
    <header className={styles.nav}>
      <a className={styles.logo} href="#top">
        <span className={styles.logoMark} aria-hidden="true">
          <svg viewBox="0 0 32 32">
            <path d="M4 8h10M14 8 9 4M14 8 9 12" />
            <path d="M28 24H18M18 24l5 4M18 24l5-4" />
          </svg>
        </span>
        <span>EndlesslyGreene</span>
      </a>
      <nav>
        {links.map(([label, href]) => (
          <motion.a
            key={href}
            href={href}
            whileHover={canAnimate ? { y: -2, color: "#ffffff" } : undefined}
            transition={{ duration: 0.28, ease }}
          >
            {label}
          </motion.a>
        ))}
      </nav>
      <motion.a
        className={styles.navButton}
        href="#contact"
        whileHover={canAnimate ? { y: -2, borderColor: "#c6ef7a" } : undefined}
        transition={{ duration: 0.28, ease }}
      >
        Contact
      </motion.a>
    </header>
  );
}
