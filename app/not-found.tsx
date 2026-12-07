import type { Metadata } from "next";
import Link from "next/link";
import { Syne } from "next/font/google";
import styles from "./home.module.css";

const display = Syne({ subsets: ["latin"], weight: ["700"], display: "swap" });

export const metadata: Metadata = {
  title: "Page not found",
  description: "The requested page is not available on EndlesslyGreene.",
  robots: {
    index: false,
    follow: false,
  },
  // Do not inherit the homepage canonical or social URL onto error responses.
  alternates: {
    canonical: null,
  },
  openGraph: {
    title: "Page not found | EndlesslyGreene",
    description: "The requested page is not available on EndlesslyGreene.",
  },
};

export default function NotFound() {
  return (
    <div className={styles.page}>
      <main
        id="top"
        style={{
          minHeight: "70vh",
          display: "grid",
          placeContent: "center",
          gap: "1rem",
          padding: "2rem 1.4rem",
          textAlign: "center",
        }}
      >
        <p className={styles.kicker}>404</p>
        <h1 className={display.className} style={{ marginBottom: 0 }}>
          Page not found.
        </h1>
        <p className={styles.intro} style={{ marginInline: "auto" }}>
          The page you requested is not available.
        </p>
        <p>
          <Link className={styles.primary} href="/">
            Back to EndlesslyGreene <span aria-hidden="true">→</span>
          </Link>
        </p>
      </main>
    </div>
  );
}
