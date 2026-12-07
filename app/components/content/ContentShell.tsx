import Link from "next/link";
import { SITE_NAME } from "../../../lib/site";
import type { ContentLink } from "../../../lib/content-routes";
import {
  INDUSTRY_LINKS,
  RESOURCE_LINKS,
  SERVICE_LINKS,
  WORK_LINKS,
} from "../../../lib/content-routes";
import styles from "../legal/legal.module.css";

export type ContentSection = "services" | "industries" | "resources" | "work";

const SECTION_NAV: Record<ContentSection, ContentLink[]> = {
  services: SERVICE_LINKS,
  industries: INDUSTRY_LINKS,
  resources: [{ href: "/resources", label: "All resources" }, ...RESOURCE_LINKS],
  work: WORK_LINKS,
};

const SECTION_LABEL: Record<ContentSection, string> = {
  services: "Services",
  industries: "Industries",
  resources: "Resources",
  work: "Work",
};

export function ContentShell({
  section,
  kicker,
  title,
  children,
  currentPath,
}: {
  section: ContentSection;
  kicker: string;
  title: string;
  children: React.ReactNode;
  currentPath: string;
}) {
  const nav = SECTION_NAV[section];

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
        <nav className={styles.topNav} aria-label={SECTION_LABEL[section]}>
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={currentPath === item.href ? "page" : undefined}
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
        <span>
          <Link href="/">Home</Link>
          {" · "}
          <Link href="/#contact">Contact</Link>
          {" · "}
          <Link href="/privacy">Privacy</Link>
        </span>
      </footer>
    </div>
  );
}

export { styles as contentStyles };
