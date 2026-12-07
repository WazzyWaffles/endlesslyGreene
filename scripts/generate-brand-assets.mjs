/**
 * Generate EndlesslyGreene browser + social branding assets.
 * Uses the site brand mark (opposing arrows) and approved palette.
 */
import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const outPublic = join(root, "public");
const outIcons = join(outPublic, "icons");
const outApp = join(root, "app");

mkdirSync(outIcons, { recursive: true });

const COLORS = {
  bg: "#07110d",
  bgSoft: "#0c1a14",
  lime: "#c6ef7a",
  highlight: "#aef022",
  deep: "#58b010",
  text: "#f1f6f3",
  muted: "#a1b3a8",
  line: "rgba(174, 240, 34, 0.08)",
};

/**
 * Favicon SVG — two-tone L-cycle mark matching brand-assets/favicon-source.png.
 * Dark green top (←) + lime bottom (→), with a clear center gap.
 */
function faviconSvg() {
  const dark = "#69b839";
  const lime = "#baf749";
  // Chunky filled L-arrows matching brand-assets/favicon-source.png.
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" role="img" aria-label="EndlesslyGreene">
  <rect x="20.5" y="4.8" width="6.2" height="9.4" fill="${dark}"/>
  <rect x="11.5" y="9.2" width="15.2" height="5" fill="${dark}"/>
  <polygon points="5.8,11.7 11.5,8.2 11.5,15.2" fill="${dark}"/>
  <rect x="5.3" y="17.8" width="6.2" height="9.4" fill="${lime}"/>
  <rect x="5.3" y="17.8" width="15.2" height="5" fill="${lime}"/>
  <polygon points="26.2,20.3 20.5,16.8 20.5,23.8" fill="${lime}"/>
</svg>`;
}

/** Preferred favicon raster source (knock black → transparent). */
async function prepareFaviconMark() {
  const src = join(root, "brand-assets/favicon-source.png");
  const { data, info } = await sharp(src)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  for (let i = 0; i < data.length; i += 4) {
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];
    if (r < 20 && g < 20 && b < 20) {
      data[i + 3] = 0;
    } else if (r < 40 && g < 40 && b < 40) {
      const t = (r + g + b) / 3;
      data[i + 3] = Math.min(255, Math.round(t * 6));
    }
  }

  return sharp(data, {
    raw: { width: info.width, height: info.height, channels: 4 },
  })
    .trim({ threshold: 8 })
    .png()
    .toBuffer();
}

async function renderFaviconIcon(size, { transparent = true } = {}) {
  const mark = await prepareFaviconMark();
  const pad = Math.round(size * (transparent ? 0.1 : 0.14));
  const inner = size - pad * 2;
  const placed = await sharp(mark)
    .resize({
      width: inner,
      height: inner,
      fit: "contain",
      background: { r: 0, g: 0, b: 0, alpha: 0 },
    })
    .png()
    .toBuffer();

  const background = transparent
    ? { r: 0, g: 0, b: 0, alpha: 0 }
    : { r: 7, g: 17, b: 13, alpha: 255 };

  return sharp({
    create: {
      width: size,
      height: size,
      channels: 4,
      background,
    },
  })
    .composite([{ input: placed, left: pad, top: pad }])
    .png({ compressionLevel: 9, effort: 10 })
    .toBuffer();
}

/** Load provided dark logo, knock black to transparent, trim to lockup. */
async function prepareDarkLogoLockup() {
  const src = join(root, "brand-assets/logo-dark.png");
  const { data, info } = await sharp(src)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  for (let i = 0; i < data.length; i += 4) {
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];
    if (r < 18 && g < 18 && b < 18) {
      data[i + 3] = 0;
    } else if (r < 35 && g < 35 && b < 35) {
      const t = (r + g + b) / 3;
      data[i + 3] = Math.min(255, Math.round(t * 8));
    }
  }

  return sharp(data, {
    raw: { width: info.width, height: info.height, channels: 4 },
  })
    .trim({ threshold: 2 })
    .png()
    .toBuffer();
}

/** Arrow mark only from logo-dark.png */
async function prepareDarkLogoMark() {
  const lockup = await prepareDarkLogoLockup();
  const meta = await sharp(lockup).metadata();
  const { data, info } = await sharp(lockup)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const col = new Array(info.width).fill(0);
  for (let x = 0; x < info.width; x++) {
    for (let y = 0; y < info.height; y++) {
      const i = (y * info.width + x) * 4;
      const r = data[i];
      const g = data[i + 1];
      const b = data[i + 2];
      const a = data[i + 3];
      if (a > 50 && g > 120 && g > b + 30) col[x]++;
    }
  }
  const first = col.findIndex((c) => c > 8);
  let valley = -1;
  for (let x = first + 40; x < Math.min(400, info.width); x++) {
    if (col[x] < 3) {
      valley = x;
      break;
    }
  }
  const width = Math.max(40, (valley > 0 ? valley - 2 : 120) - 0);
  return sharp(lockup)
    .extract({ left: 0, top: 0, width, height: meta.height })
    .trim({ threshold: 2 })
    .png()
    .toBuffer();
}

/** Build a multi-size .ico with embedded PNG payloads (modern browsers). */
function buildIco(entriesIn) {
  // entriesIn: [{ size, buf }] where size is pixel edge length
  const count = entriesIn.length;
  const headerSize = 6;
  const dirEntrySize = 16;
  const dirSize = headerSize + dirEntrySize * count;

  let offset = dirSize;
  const entries = entriesIn.map(({ size, buf }) => {
    const entry = { size, buf, offset, byteLength: buf.length };
    offset += buf.length;
    return entry;
  });

  const out = Buffer.alloc(offset);
  // ICONDIR
  out.writeUInt16LE(0, 0); // reserved
  out.writeUInt16LE(1, 2); // type = icon
  out.writeUInt16LE(count, 4);

  entries.forEach((entry, i) => {
    const o = headerSize + i * dirEntrySize;
    // ICO width/height byte: 0 means 256
    const dim = entry.size >= 256 ? 0 : entry.size;
    out.writeUInt8(dim, o);
    out.writeUInt8(dim, o + 1);
    out.writeUInt8(0, o + 2); // color count
    out.writeUInt8(0, o + 3); // reserved
    out.writeUInt16LE(1, o + 4); // planes
    out.writeUInt16LE(32, o + 6); // bit count
    out.writeUInt32LE(entry.byteLength, o + 8);
    out.writeUInt32LE(entry.offset, o + 12);
    entry.buf.copy(out, entry.offset);
  });

  return out;
}

async function svgToPng(svg, size, { optimize = true } = {}) {
  const pipeline = sharp(Buffer.from(svg))
    .resize(size, size, { fit: "fill" })
    .png(
      optimize
        ? { compressionLevel: 9, palette: false, effort: 10 }
        : { compressionLevel: 9 },
    );
  return pipeline.toBuffer();
}

async function renderMarkIcon(size, { transparent = true } = {}) {
  const mark = await prepareDarkLogoMark();
  const pad = Math.round(size * (transparent ? 0.08 : 0.16));
  const inner = size - pad * 2;
  const placed = await sharp(mark)
    .resize({
      width: inner,
      height: inner,
      fit: "contain",
      background: { r: 0, g: 0, b: 0, alpha: 0 },
    })
    .png()
    .toBuffer();

  const background = transparent
    ? { r: 0, g: 0, b: 0, alpha: 0 }
    : { r: 7, g: 17, b: 13, alpha: 255 };

  return sharp({
    create: {
      width: size,
      height: size,
      channels: 4,
      background,
    },
  })
    .composite([{ input: placed, left: pad, top: pad }])
    .png({ compressionLevel: 9, effort: 10 })
    .toBuffer();
}

async function generateIcons() {
  const svg = faviconSvg();
  writeFileSync(join(outPublic, "favicon.svg"), svg);
  writeFileSync(join(outApp, "icon.svg"), svg);

  // Persist extracted lockup + mark for reuse
  mkdirSync(join(outPublic, "brand"), { recursive: true });
  const lockup = await prepareDarkLogoLockup();
  writeFileSync(join(root, "brand-assets/logo-dark-lockup.png"), lockup);
  writeFileSync(join(outPublic, "brand/logo-dark.png"), lockup);
  const markOnly = await prepareDarkLogoMark();
  writeFileSync(join(root, "brand-assets/logo-mark.png"), markOnly);

  const sizes = {
    16: join(outIcons, "icon-16.png"),
    32: join(outIcons, "icon-32.png"),
    48: join(outIcons, "icon-48.png"),
    192: join(outIcons, "icon-192.png"),
  };

  // Persist the approved favicon mark for reuse
  const faviconMark = await prepareFaviconMark();
  writeFileSync(join(root, "brand-assets/favicon-mark.png"), faviconMark);

  const buffers = {};
  for (const [sizeStr, path] of Object.entries(sizes)) {
    const size = Number(sizeStr);
    const buf = await renderFaviconIcon(size, { transparent: true });
    writeFileSync(path, buf);
    buffers[size] = buf;
    console.log(`wrote ${path.replace(root + "/", "")} (${buf.length} bytes)`);
  }

  // Apple touch: solid dark plate (iOS fills transparent icons with black otherwise)
  const apple = await renderFaviconIcon(180, { transparent: false });
  writeFileSync(join(outIcons, "apple-touch-icon.png"), apple);
  writeFileSync(join(outApp, "apple-icon.png"), apple);
  console.log("wrote public/icons/apple-touch-icon.png + app/apple-icon.png");

  const ico = buildIco([
    { size: 16, buf: buffers[16] },
    { size: 32, buf: buffers[32] },
    { size: 48, buf: buffers[48] },
  ]);
  writeFileSync(join(outPublic, "favicon.ico"), ico);
  writeFileSync(join(outApp, "favicon.ico"), ico);
  console.log(`wrote favicon.ico (${ico.length} bytes)`);
}

/** Full provided logo lockup for social images. */
async function prepareOgLockup() {
  return sharp(await prepareDarkLogoLockup())
    .resize({ width: 520, withoutEnlargement: true })
    .png({ compressionLevel: 9 })
    .toBuffer();
}

async function generateOgImage() {
  const W = 1200;
  const H = 630;

  // Subtle grid background matching the site
  const gridSvg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
  <defs>
    <linearGradient id="wash" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${COLORS.bg}"/>
      <stop offset="55%" stop-color="${COLORS.bgSoft}"/>
      <stop offset="100%" stop-color="${COLORS.bg}"/>
    </linearGradient>
    <pattern id="grid" width="72" height="72" patternUnits="userSpaceOnUse">
      <path d="M72 0H0V72" fill="none" stroke="${COLORS.line}" stroke-width="1"/>
    </pattern>
  </defs>
  <rect width="${W}" height="${H}" fill="url(#wash)"/>
  <rect width="${W}" height="${H}" fill="url(#grid)"/>
  <circle cx="980" cy="120" r="220" fill="none" stroke="rgba(174,240,34,0.06)" stroke-width="1"/>
  <circle cx="980" cy="120" r="140" fill="none" stroke="rgba(174,240,34,0.05)" stroke-width="1"/>
</svg>`;

  const background = await sharp(Buffer.from(gridSvg)).png().toBuffer();

  // Device artwork — approved monitor + iPhone
  const monitor = await sharp(join(outPublic, "devices/studio-display.png"))
    .resize({ width: 720, withoutEnlargement: true })
    .png()
    .toBuffer();
  const monitorMeta = await sharp(monitor).metadata();

  const phone = await sharp(join(outPublic, "devices/iphone-atelier.png"))
    .resize({ height: 420, withoutEnlargement: true })
    .png()
    .toBuffer();
  const phoneMeta = await sharp(phone).metadata();

  const logo = await prepareOgLockup();

  const monitorLeft = 48;
  const monitorTop = H - (monitorMeta.height || 0) + 36;
  const phoneLeft = monitorLeft + (monitorMeta.width || 0) - 100;
  const phoneTop = H - (phoneMeta.height || 0) - 28;

  // Site headline + positioning — matches approved homepage copy.
  const copySvg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
  <text x="64" y="72" fill="${COLORS.muted}" font-family="Arial, Helvetica, sans-serif" font-size="15" font-weight="600" letter-spacing="3.2">WEB DESIGN FOR CONTRACTORS</text>
  <text x="64" y="128" fill="${COLORS.text}" font-family="Arial, Helvetica, sans-serif" font-size="40" font-weight="700" letter-spacing="-0.8">Your business.</text>
  <text x="64" y="176" fill="${COLORS.text}" font-family="Arial, Helvetica, sans-serif" font-size="40" font-weight="700" letter-spacing="-0.8">Better represented.</text>
</svg>`;

  const logoLeft = 64;
  const logoTop = 214;

  const composed = await sharp(background)
    .composite([
      { input: monitor, left: monitorLeft, top: Math.max(0, monitorTop) },
      {
        input: phone,
        left: Math.min(W - (phoneMeta.width || 0) - 36, phoneLeft),
        top: Math.max(0, phoneTop),
      },
      {
        // Full-frame vertical wash + solid left scrim so device UI never
        // ghosts through the headline / logo lockup.
        input: Buffer.from(
          `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
            <defs>
              <linearGradient id="fadeY" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="${COLORS.bg}" stop-opacity="0.45"/>
                <stop offset="40%" stop-color="${COLORS.bg}" stop-opacity="0.72"/>
                <stop offset="100%" stop-color="${COLORS.bg}" stop-opacity="0.96"/>
              </linearGradient>
              <linearGradient id="fadeX" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stop-color="${COLORS.bg}" stop-opacity="0.92"/>
                <stop offset="42%" stop-color="${COLORS.bg}" stop-opacity="0.55"/>
                <stop offset="70%" stop-color="${COLORS.bg}" stop-opacity="0.12"/>
                <stop offset="100%" stop-color="${COLORS.bg}" stop-opacity="0"/>
              </linearGradient>
            </defs>
            <rect width="${W}" height="${H}" fill="url(#fadeY)"/>
            <rect width="${W}" height="${H}" fill="url(#fadeX)"/>
          </svg>`,
        ),
        left: 0,
        top: 0,
      },
      { input: await sharp(Buffer.from(copySvg)).png().toBuffer(), left: 0, top: 0 },
      { input: logo, left: logoLeft, top: logoTop },
    ])
    .jpeg({ quality: 88, mozjpeg: true })
    .toBuffer();

  const ogPath = join(outPublic, "og-image.jpg");
  writeFileSync(ogPath, composed);
  console.log(`wrote public/og-image.jpg (${composed.length} bytes)`);

  // App Router file conventions (special metadata routes)
  const ogPng = await sharp(composed)
    .png({ compressionLevel: 9, effort: 10 })
    .toBuffer();
  writeFileSync(join(outApp, "opengraph-image.png"), ogPng);
  writeFileSync(join(outApp, "twitter-image.png"), ogPng);
  const alt =
    "EndlesslyGreene — web design for contractors, with desktop and mobile website artwork";
  writeFileSync(join(outApp, "opengraph-image.alt.txt"), alt);
  writeFileSync(join(outApp, "twitter-image.alt.txt"), alt);
  console.log(`wrote app/opengraph-image.png + twitter-image.png (${ogPng.length} bytes)`);

  // Optimized public PNG twin for explicit metadata URLs
  const ogPngPublic = await sharp(composed)
    .resize(1200, 630)
    .png({ compressionLevel: 9, effort: 10 })
    .toBuffer();
  writeFileSync(join(outPublic, "og-image.png"), ogPngPublic);
  console.log(`wrote public/og-image.png (${ogPngPublic.length} bytes)`);
}

async function main() {
  console.log("Generating EndlesslyGreene brand assets…");
  await generateIcons();
  await generateOgImage();
  console.log("Done.");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
