import type { Metadata, Viewport } from "next";
import { Outfit } from "next/font/google";
import { JsonLd } from "./components/JsonLd";
import { TrackingRoot } from "./components/tracking/TrackingRoot";
import {
  isProductionIndexingEnabled,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_TITLE,
  SITE_URL,
} from "../lib/site";
import "./globals.css";

/**
 * Single body font for the whole site (homepage + legal).
 * Removes the unused Familjen Grotesk download that previously sat on <html>.
 */
const sans = Outfit({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
  preload: true,
  adjustFontFallback: true,
});

const allowIndexing = isProductionIndexingEnabled();

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  authors: [{ name: SITE_NAME }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  alternates: {
    canonical: "/",
  },
  // Prefer explicit public/ icons over App Router icon file conventions
  // so the head does not emit duplicate favicon links.
  icons: {
    // Versioned paths force browsers (esp. Arc) to drop sticky favicon caches.
    icon: [
      { url: "/icons/favicon-v2.ico", sizes: "16x16 32x32 48x48" },
      { url: "/icons/favicon-v2.svg", type: "image/svg+xml" },
      { url: "/icons/icon-32-v2.png", sizes: "32x32", type: "image/png" },
      { url: "/icons/icon-48-v2.png", sizes: "48x48", type: "image/png" },
      { url: "/icons/icon-192-v2.png", sizes: "192x192", type: "image/png" },
    ],
    apple: [{ url: "/icons/apple-touch-icon-v2.png", sizes: "180x180", type: "image/png" }],
    shortcut: ["/icons/favicon-v2.ico"],
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    // Path form resolves against metadataBase (no trailing slash).
    url: "/",
    siteName: SITE_NAME,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    // Image provided by app/opengraph-image.png (App Router file convention)
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    // Image provided by app/twitter-image.png (App Router file convention)
  },
  robots: allowIndexing
    ? {
        index: true,
        follow: true,
        googleBot: {
          index: true,
          follow: true,
          "max-image-preview": "large",
          "max-snippet": -1,
          "max-video-preview": -1,
        },
      }
    : {
        index: false,
        follow: false,
        nocache: true,
        googleBot: {
          index: false,
          follow: false,
          noimageindex: true,
        },
      },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#07110d" },
    { media: "(prefers-color-scheme: dark)", color: "#07110d" },
  ],
  colorScheme: "dark",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-US" className={sans.className}>
      <body>
        <noscript>
          <style>{`
            h1, h2, h3, p, li, article, section, a, img, span {
              opacity: 1 !important;
              transform: none !important;
            }
          `}</style>
        </noscript>
        <TrackingRoot>
          <JsonLd />
          {children}
        </TrackingRoot>
      </body>
    </html>
  );
}
