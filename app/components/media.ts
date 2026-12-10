/** Responsive device + portfolio sources (AVIF / WebP / fallback). */

export const studioDisplay = {
  width: 1800,
  height: 1387,
  sizes: "(max-width: 860px) 79vw, min(836px, 75vw)",
  sources: [
    {
      width: 900,
      avif: "/devices/studio-display-w900.avif",
      webp: "/devices/studio-display-w900.webp",
      fallback: "/devices/studio-display-w900.png",
    },
    {
      width: 1800,
      avif: "/devices/studio-display-w1800.avif",
      webp: "/devices/studio-display-w1800.webp",
      fallback: "/devices/studio-display-w1800.png",
    },
  ],
} as const;

export const iphoneAtelier = {
  width: 540,
  height: 1104,
  sizes: "(max-width: 860px) 18vw, 159px",
  sources: [
    {
      width: 360,
      avif: "/devices/iphone-atelier-w360.avif",
      webp: "/devices/iphone-atelier-w360.webp",
      fallback: "/devices/iphone-atelier-w360.png",
    },
    {
      width: 540,
      avif: "/devices/iphone-atelier-w540.avif",
      webp: "/devices/iphone-atelier-w540.webp",
      fallback: "/devices/iphone-atelier-w540.png",
    },
  ],
} as const;

/** Studio Display + iPhone with CSI Renovations demo on screen. */
export const studioDisplayCsi = {
  width: 1800,
  height: 1387,
  sizes: "(max-width: 860px) 79vw, min(836px, 75vw)",
  sources: [
    {
      width: 900,
      avif: "/devices/studio-display-csi-w900.avif",
      webp: "/devices/studio-display-csi-w900.webp",
      fallback: "/devices/studio-display-csi-w900.png",
    },
    {
      width: 1800,
      avif: "/devices/studio-display-csi-w1800.avif",
      webp: "/devices/studio-display-csi-w1800.webp",
      fallback: "/devices/studio-display-csi-w1800.png",
    },
  ],
} as const;

export const iphoneCsi = {
  width: 540,
  height: 1104,
  sizes: "(max-width: 860px) 18vw, 159px",
  sources: [
    {
      width: 360,
      avif: "/devices/iphone-csi-w360.avif",
      webp: "/devices/iphone-csi-w360.webp",
      fallback: "/devices/iphone-csi-w360.png",
    },
    {
      width: 540,
      avif: "/devices/iphone-csi-w540.avif",
      webp: "/devices/iphone-csi-w540.webp",
      fallback: "/devices/iphone-csi-w540.png",
    },
  ],
} as const;

/** Studio Display + iPhone with API Roofing demo on screen. */
export const studioDisplayApiroofing = {
  width: 1800,
  height: 1387,
  sizes: "(max-width: 860px) 79vw, min(836px, 75vw)",
  sources: [
    {
      width: 900,
      avif: "/devices/studio-display-apiroofing-w900.avif",
      webp: "/devices/studio-display-apiroofing-w900.webp",
      fallback: "/devices/studio-display-apiroofing-w900.png",
    },
    {
      width: 1800,
      avif: "/devices/studio-display-apiroofing-w1800.avif",
      webp: "/devices/studio-display-apiroofing-w1800.webp",
      fallback: "/devices/studio-display-apiroofing-w1800.png",
    },
  ],
} as const;

export const iphoneApiroofing = {
  width: 540,
  height: 1104,
  sizes: "(max-width: 860px) 18vw, 159px",
  sources: [
    {
      width: 360,
      avif: "/devices/iphone-apiroofing-w360.avif",
      webp: "/devices/iphone-apiroofing-w360.webp",
      fallback: "/devices/iphone-apiroofing-w360.png",
    },
    {
      width: 540,
      avif: "/devices/iphone-apiroofing-w540.avif",
      webp: "/devices/iphone-apiroofing-w540.webp",
      fallback: "/devices/iphone-apiroofing-w540.png",
    },
  ],
} as const;

/** Full-width Dillon Roofing desktop viewport (no side crop). */
export const dillonRoofingDesktop = {
  width: 1920,
  height: 1200,
  sizes: "(max-width: 860px) 100vw, min(720px, 100%)",
  sources: [
    {
      width: 960,
      avif: "/concepts/dillon-roofing-desktop-w960.avif",
      webp: "/concepts/dillon-roofing-desktop-w960.webp",
      fallback: "/concepts/dillon-roofing-desktop-w960.jpg",
    },
    {
      width: 1440,
      avif: "/concepts/dillon-roofing-desktop-w1440.avif",
      webp: "/concepts/dillon-roofing-desktop-w1440.webp",
      fallback: "/concepts/dillon-roofing-desktop-w1440.jpg",
    },
    {
      width: 1920,
      avif: "/concepts/dillon-roofing-desktop-w1920.avif",
      webp: "/concepts/dillon-roofing-desktop-w1920.webp",
      fallback: "/concepts/dillon-roofing-desktop-w1920.jpg",
    },
  ],
} as const;

export const conceptImages = {
  "csi-roofers": {
    width: 800,
    height: 3402,
    sources: [
      {
        width: 480,
        avif: "/concepts/csi-roofers-w480.avif?v=3",
        webp: "/concepts/csi-roofers-w480.webp?v=3",
        fallback: "/concepts/csi-roofers-w480.jpg?v=3",
      },
      {
        width: 800,
        avif: "/concepts/csi-roofers-w800.avif?v=3",
        webp: "/concepts/csi-roofers-w800.webp?v=3",
        fallback: "/concepts/csi-roofers-w800.jpg?v=3",
      },
    ],
  },
  "mccarty-roofing": {
    width: 800,
    height: 3574,
    sources: [
      {
        width: 480,
        avif: "/concepts/mccarty-roofing-w480.avif?v=3",
        webp: "/concepts/mccarty-roofing-w480.webp?v=3",
        fallback: "/concepts/mccarty-roofing-w480.jpg?v=3",
      },
      {
        width: 800,
        avif: "/concepts/mccarty-roofing-w800.avif?v=3",
        webp: "/concepts/mccarty-roofing-w800.webp?v=3",
        fallback: "/concepts/mccarty-roofing-w800.jpg?v=3",
      },
    ],
  },
  "dillon-roofing": {
    width: 800,
    height: 2869,
    sources: [
      {
        width: 480,
        avif: "/concepts/dillon-roofing-w480.avif?v=3",
        webp: "/concepts/dillon-roofing-w480.webp?v=3",
        fallback: "/concepts/dillon-roofing-w480.jpg?v=3",
      },
      {
        width: 800,
        avif: "/concepts/dillon-roofing-w800.avif?v=3",
        webp: "/concepts/dillon-roofing-w800.webp?v=3",
        fallback: "/concepts/dillon-roofing-w800.jpg?v=3",
      },
    ],
  },
} as const;

export const portfolioSizes = "(max-width: 860px) 100vw, 33vw";
