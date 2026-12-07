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

export const conceptImages = {
  "arch-hero-cubic": {
    width: 800,
    height: 450,
    sources: [
      {
        width: 480,
        avif: "/concepts/arch-hero-cubic-w480.avif",
        webp: "/concepts/arch-hero-cubic-w480.webp",
        fallback: "/concepts/arch-hero-cubic-w480.jpg",
      },
      {
        width: 800,
        avif: "/concepts/arch-hero-cubic-w800.avif",
        webp: "/concepts/arch-hero-cubic-w800.webp",
        fallback: "/concepts/arch-hero-cubic-w800.jpg",
      },
    ],
  },
  "bath-brass": {
    width: 800,
    height: 450,
    sources: [
      {
        width: 480,
        avif: "/concepts/bath-brass-w480.avif",
        webp: "/concepts/bath-brass-w480.webp",
        fallback: "/concepts/bath-brass-w480.jpg",
      },
      {
        width: 800,
        avif: "/concepts/bath-brass-w800.avif",
        webp: "/concepts/bath-brass-w800.webp",
        fallback: "/concepts/bath-brass-w800.jpg",
      },
    ],
  },
  "terrace-stone": {
    width: 800,
    height: 450,
    sources: [
      {
        width: 480,
        avif: "/concepts/terrace-stone-w480.avif",
        webp: "/concepts/terrace-stone-w480.webp",
        fallback: "/concepts/terrace-stone-w480.jpg",
      },
      {
        width: 800,
        avif: "/concepts/terrace-stone-w800.avif",
        webp: "/concepts/terrace-stone-w800.webp",
        fallback: "/concepts/terrace-stone-w800.jpg",
      },
    ],
  },
} as const;

export const portfolioSizes = "(max-width: 860px) 100vw, 33vw";
