import type { Metadata } from "next";
import { Familjen_Grotesk } from "next/font/google";
import "./globals.css";

const grotesk = Familjen_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "EndlesslyGreene — Web Design for Contractors",
  description:
    "EndlesslyGreene is a web design agency specializing in websites for contractors and home-service businesses. Design, development, hosting, and maintenance.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={grotesk.className}>
      <body>{children}</body>
    </html>
  );
}
