import type { Metadata } from "next";

/**
 * Prototypes are internal art-direction surfaces — never index them.
 */
export const metadata: Metadata = {
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: {
      index: false,
      follow: false,
      noimageindex: true,
    },
  },
  // Prevent inheriting the homepage canonical onto prototype routes.
  alternates: {
    canonical: null,
  },
};

export default function PrototypesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
