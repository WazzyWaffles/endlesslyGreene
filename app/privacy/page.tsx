import type { Metadata } from "next";
import Link from "next/link";
import {
  LegalShell,
  legalStyles as styles,
} from "../components/legal/LegalShell";
import { PageJsonLd } from "../components/PageJsonLd";
import { CookiePreferencesButton } from "../components/tracking/CookiePreferencesButton";
import {
  LEGAL_EFFECTIVE_DATE_DISPLAY,
  LEGAL_ENTITY_DESCRIPTION,
  pageSocialMetadata,
  SITE_CONTACT_EMAIL,
  SITE_NAME,
  SITE_URL,
} from "../../lib/site";

const privacyTitle = "Privacy Policy";
const privacyDescription = `How ${SITE_NAME} handles information on this website, including cookies and Google Analytics.`;

export const metadata: Metadata = {
  title: privacyTitle,
  description: privacyDescription,
  alternates: { canonical: "/privacy" },
  ...pageSocialMetadata({
    title: `${privacyTitle} | ${SITE_NAME}`,
    description: privacyDescription,
    path: "/privacy",
  }),
};

export default function PrivacyPage() {
  return (
    <LegalShell kicker="Privacy" title="Privacy Policy" current="privacy">
      <PageJsonLd
        path="/privacy"
        name={privacyTitle}
        description={privacyDescription}
      />
      <p className={styles.meta}>Effective: {LEGAL_EFFECTIVE_DATE_DISPLAY}</p>
      <p className={styles.lede}>
        This Privacy Policy describes how {SITE_NAME} ({LEGAL_ENTITY_DESCRIPTION})
        handles information in connection with {SITE_URL}. This site is an
        authority and portfolio website for prospects contacted through direct
        outreach. It is meant to be clear and proportionate to that use.
      </p>

      <section className={styles.section}>
        <h2>Who we are</h2>
        <p>
          {SITE_NAME} designs, develops, and maintains professional websites for
          contractors and home-service businesses. Contact:{" "}
          <a href={`mailto:${SITE_CONTACT_EMAIL}`}>{SITE_CONTACT_EMAIL}</a>.
        </p>
      </section>

      <section className={styles.section}>
        <h2>Information we collect</h2>
        <p>
          <strong style={{ color: "#f4f1ea" }}>Inquiry form.</strong> If you use
          the contact form, you may provide a name, email address, and message.
          The form on this site is currently a front-end interface only and does
          not transmit submissions to a server. If a submission service is added
          later, the same categories of information would apply, and this policy
          will be updated.
        </p>
        <p>
          <strong style={{ color: "#f4f1ea" }}>Essential technical data.</strong>{" "}
          Like most websites, our host may process basic request data (such as IP
          address, browser type, and timestamps) needed to deliver and secure the
          site.
        </p>
        <p>
          <strong style={{ color: "#f4f1ea" }}>Analytics (optional).</strong> If
          you accept analytics cookies, Google Analytics 4 may collect usage
          information such as pages viewed, approximate device or browser
          characteristics, referral source, scroll depth, and interaction events
          (for example portfolio or contact link clicks). We do not send names,
          email addresses, telephone numbers, or form message contents through
          analytics event parameters.
        </p>
      </section>

      <section className={styles.section}>
        <h2>Cookies and Google Analytics</h2>
        <p>
          We use <strong style={{ color: "#f4f1ea" }}>Google Tag Manager</strong>{" "}
          as the only client-side tag loader. After you accept analytics, GTM may
          load <strong style={{ color: "#f4f1ea" }}>Google Analytics 4</strong> to
          measure aggregated traffic and engagement.
        </p>
        <ul>
          <li>
            <strong style={{ color: "#f4f1ea" }}>Essential:</strong> remembers
            your cookie choice and supports basic site operation.
          </li>
          <li>
            <strong style={{ color: "#f4f1ea" }}>Analytics (optional):</strong>{" "}
            Google Analytics cookies/storage, only after you accept.
          </li>
        </ul>
        <p>
          Advertising cookies and Meta Pixel are not used on this site at this
          time. You can accept, reject, or change analytics preferences at any
          time.
        </p>
        <p>
          <CookiePreferencesButton />
        </p>
      </section>

      <section className={styles.section}>
        <h2>How we use information</h2>
        <ul>
          <li>Operate, secure, and improve this website</li>
          <li>Respond to inquiries when a working submission path exists</li>
          <li>Understand aggregated site usage when analytics consent is given</li>
        </ul>
      </section>

      <section className={styles.section}>
        <h2>Service providers</h2>
        <p>
          The site is hosted on Vercel. Analytics, when enabled, is provided by
          Google through Google Tag Manager and Google Analytics 4. Those
          providers process data under their own terms and privacy policies.
          Hosting and analytics providers may process technical data in the
          United States or other countries where they operate.
        </p>
      </section>

      <section className={styles.section}>
        <h2>What we do not do (today)</h2>
        <ul>
          <li>
            We do not run Meta Pixel or other advertising pixels on this site at
            this time.
          </li>
          <li>
            We do not operate user accounts, paid checkout, or a live inquiry
            backend on this site.
          </li>
          <li>
            We do not claim certification under any specific privacy statute in
            this policy; see counsel before asserting compliance labels.
          </li>
        </ul>
      </section>

      <section className={styles.section}>
        <h2>Sharing and retention</h2>
        <p>
          We do not sell personal information. Information is shared only with
          providers needed to run the site, or when required by law. Analytics
          data is retained according to the Google Analytics settings configured
          for this property. Cookie preferences are stored in your browser until
          you change or clear them.
        </p>
      </section>

      <section className={styles.section}>
        <h2>Your choices</h2>
        <p>
          Use Accept all, Reject all, or Customize on the cookie banner, or open{" "}
          <strong style={{ color: "#f4f1ea" }}>Cookie preferences</strong> from
          the site footer. You may also control cookies through your browser.
        </p>
      </section>

      <section className={styles.section}>
        <h2>Children</h2>
        <p>
          This site is not directed to children under 13, and we do not knowingly
          collect personal information from children.
        </p>
      </section>

      <section className={styles.section}>
        <h2>Contact and updates</h2>
        <p>
          Questions about this policy:{" "}
          <a href={`mailto:${SITE_CONTACT_EMAIL}`}>{SITE_CONTACT_EMAIL}</a>. We
          may update this page from time to time; the effective line above will
          change when we do. See also our{" "}
          <Link href="/terms">Terms of Use</Link>.
        </p>
      </section>
    </LegalShell>
  );
}
