/**
 * Regenerate responsive AVIF/WebP(/PNG|JPG) derivatives for hero + portfolio.
 * Run: node scripts/optimize-media.mjs
 */
import sharp from "sharp";
import { stat } from "node:fs/promises";

async function report(p) {
  const s = await stat(p);
  console.log(`  ${p}: ${(s.size / 1024).toFixed(1)}KB`);
}

async function heroPng(src, destBase, widths) {
  for (const w of widths) {
    const base = sharp(src)
      .ensureAlpha()
      .resize({ width: w, withoutEnlargement: true, fit: "inside" });
    await base
      .clone()
      .webp({ quality: 92, alphaQuality: 100, effort: 6 })
      .toFile(`${destBase}-w${w}.webp`);
    await base
      .clone()
      .avif({ quality: 80, effort: 6 })
      .toFile(`${destBase}-w${w}.avif`);
    await base
      .clone()
      .png({ compressionLevel: 9 })
      .toFile(`${destBase}-w${w}.png`);
    await report(`${destBase}-w${w}.webp`);
    await report(`${destBase}-w${w}.avif`);
    await report(`${destBase}-w${w}.png`);
  }
}

async function conceptJpg(src, destBase, widths) {
  for (const w of widths) {
    const base = sharp(src).resize({
      width: w,
      withoutEnlargement: true,
      fit: "inside",
    });
    await base.clone().webp({ quality: 76, effort: 6 }).toFile(`${destBase}-w${w}.webp`);
    await base.clone().avif({ quality: 72, effort: 6 }).toFile(`${destBase}-w${w}.avif`);
    await base
      .clone()
      .jpeg({ quality: 76, mozjpeg: true })
      .toFile(`${destBase}-w${w}.jpg`);
    await report(`${destBase}-w${w}.webp`);
    await report(`${destBase}-w${w}.avif`);
    await report(`${destBase}-w${w}.jpg`);
  }
}

console.log("Hero devices");
await heroPng(
  "public/devices/studio-display.png",
  "public/devices/studio-display",
  [900, 1800],
);
await heroPng(
  "public/devices/iphone-atelier.png",
  "public/devices/iphone-atelier",
  [360, 540],
);

for (const name of ["csi-roofers", "mccarty-roofing", "dillon-roofing"]) {
  console.log(`Concept ${name}`);
  await conceptJpg(
    `public/concepts/${name}.jpg`,
    `public/concepts/${name}`,
    [480, 800],
  );
}

console.log("Done");
