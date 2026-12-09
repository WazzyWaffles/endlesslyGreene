/**
 * Portfolio demos hosted on the preview platform.
 * Embeds are proxied same-origin so cards can show a live miniature
 * (preview responses send X-Frame-Options: SAMEORIGIN).
 */
export const workPreviews = {
  "csi-roofers": {
    upstream: "https://www.preview.endlesslygreene.com/csiroofers/",
    baseHref: "https://www.preview.endlesslygreene.com/csiroofers/",
    pageHeight: 5941,
  },
  "mccarty-roofing": {
    upstream: "https://www.preview.endlesslygreene.com/mccartyroofing/",
    baseHref: "https://www.preview.endlesslygreene.com/mccartyroofing/",
    pageHeight: 6295,
  },
  "dillon-roofing": {
    upstream: "https://www.preview.endlesslygreene.com/dillonroofing/",
    baseHref: "https://www.preview.endlesslygreene.com/dillonroofing/",
    pageHeight: 4985,
  },
} as const;

export type WorkPreviewSlug = keyof typeof workPreviews;

export function isWorkPreviewSlug(value: string): value is WorkPreviewSlug {
  return Object.prototype.hasOwnProperty.call(workPreviews, value);
}
