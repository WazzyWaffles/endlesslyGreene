/**
 * Probe prefers-reduced-motion WITHOUT Playwright emulation overrides,
 * using the system Firefox binary so OS accessibility settings apply.
 */
import { chromium, firefox, webkit } from "playwright";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const BASE = process.env.BASE_URL || "http://127.0.0.1:3000";

async function probe(label, browserType, launchOpts = {}) {
  const browser = await browserType.launch({ headless: true, ...launchOpts });
  // Intentionally do NOT set reducedMotion — inherit browser/OS default.
  const context = await browser.newContext({
    viewport: { width: 1280, height: 800 },
  });
  const page = await context.newPage();
  await page.goto(BASE, { waitUntil: "domcontentloaded", timeout: 20000 });
  await page.waitForSelector('[class*="tiltLayer"]', { timeout: 15000 });
  await page.waitForTimeout(1600);
  const data = await page.evaluate(() => {
    const tilts = [...document.querySelectorAll('[class*="tiltLayer"]')];
    const floats = tilts.map((t) => t.parentElement);
    const tys = floats.map((el) => {
      const tr = getComputedStyle(el).transform;
      if (!tr || tr === "none") return 0;
      return +new DOMMatrixReadOnly(tr).m42.toFixed(3);
    });
    return {
      reducedMotion: matchMedia("(prefers-reduced-motion: reduce)").matches,
      hoverAndFine: matchMedia("(hover: hover) and (pointer: fine)").matches,
      floatTy: tys,
    };
  });
  await page.waitForTimeout(1200);
  const later = await page.evaluate(() => {
    const tilts = [...document.querySelectorAll('[class*="tiltLayer"]')];
    return tilts.map((t) => {
      const tr = getComputedStyle(t.parentElement).transform;
      if (!tr || tr === "none") return 0;
      return +new DOMMatrixReadOnly(tr).m42.toFixed(3);
    });
  });
  await browser.close();
  const changed = data.floatTy.some((v, i) => Math.abs(v - later[i]) > 0.8);
  return { label, ...data, floatTyLater: later, floatAppearsActive: changed };
}

const ffPath = "/Applications/Firefox.app/Contents/MacOS/firefox";
const results = [];
results.push(await probe("playwright-firefox-default", firefox));
if (fs.existsSync(ffPath)) {
  results.push(
    await probe("system-firefox-default", firefox, { executablePath: ffPath }),
  );
}
results.push(await probe("playwright-chromium-default", chromium));
results.push(await probe("playwright-webkit-default", webkit));

console.log(JSON.stringify(results, null, 2));
