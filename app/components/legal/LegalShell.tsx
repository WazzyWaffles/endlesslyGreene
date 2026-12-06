import Link from "next/link";
import { SITE_NAME } from "../../../lib/site";
import styles from "./legal.module.css";

const nav = [
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
] as const;

export function LegalShell({
  kicker,
  title,
  children,
  current,
}: {
  kicker: string;
  title: string;
  children: React.ReactNode;
  current: "privacy" | "terms";
}) {
  return (
    <div className={styles.shell}>
      <header className={styles.top}>
        <Link className={styles.brand} href="/" aria-label={`${SITE_NAME} home`}>
          <span className={styles.brandMark} aria-hidden="true">
            <svg viewBox="0 0 32 32" aria-hidden="true" focusable="false">
              <path d="M4 8h10M14 8 9 4M14 8 9 12" />
              <path d="M28 24H18M18 24l5 4M18 24l5-4" />
            </svg>
          </span>
          <span>{SITE_NAME}</span>
        </Link>
        <nav className={styles.topNav} aria-label="Legal">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={
                current === item.label.toLowerCase() ? "page" : undefined
              }
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </header>

      <main className={styles.main} id="top">
        <p className={styles.kicker}>{kicker}</p>
        <h1 className={styles.title}>{title}</h1>
        {children}
      </main>

      <footer className={styles.footer}>
        <span>{SITE_NAME}</span>
        <Link href="/">Back to site</Link>
      </footer>
    </div>
  );
}

export { styles as legalStyles };
