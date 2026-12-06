/**
 * Cross-browser hero animation diagnostics for EndlesslyGreene.
 */
import { chromium, firefox, webkit } from "playwright";

const BASE = process.env.BASE_URL || "http://127.0.0.1:3000";
const ONLY = process.env.ONLY_BROWSER || ""; // optional: chromium|firefox|webkit

const BROWSERS = [
  ["chromium", chromium],
  ["firefox", firefox],
  ["webkit", webkit],
].filter(([name]) => !ONLY || name === ONLY);

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

async function samplePage(page) {
  return page.evaluate(() => {
    const tilts = Array.from(document.querySelectorAll('[class*="tiltLayer"]'));
    const floats = tilts.map((t) => t.parentElement).filter(Boolean);
    const enters = floats.map((f) => f.parentElement).filter(Boolean);

    const parseTransform = (el) => {
      if (!el) return null;
      const cs = getComputedStyle(el);
      const t = cs.transform;
      const inline = el.style.transform || "";
      let tx = 0;
      let ty = 0;
      let rotate = 0;
      if (t && t !== "none") {
        const m = new DOMMatrixReadOnly(t);
        tx = m.m41;
        ty = m.m42;
        rotate = (Math.atan2(m.m12, m.m11) * 180) / Math.PI;
      }
      const rotY = /rotateY\(([-.\d]+)deg\)/.exec(inline);
      const rotX = /rotateX\(([-.\d]+)deg\)/.exec(inline);
      return {
        transform: t.slice(0, 120),
        inline: inline.slice(0, 220),
        opacity: +Number(cs.opacity).toFixed(3),
        tx: +tx.toFixed(3),
        ty: +ty.toFixed(3),
        rotate2d: +rotate.toFixed(3),
        rotateX: rotX ? +(+rotX[1]).toFixed(3) : 0,
        rotateY: rotY ? +(+rotY[1]).toFixed(3) : 0,
      };
    };

    return {
      reducedMotion: matchMedia("(prefers-reduced-motion: reduce)").matches,
      hover: matchMedia("(hover: hover)").matches,
      pointerFine: matchMedia("(pointer: fine)").matches,
      hoverAndFine: matchMedia("(hover: hover) and (pointer: fine)").matches,
      visibility: document.visibilityState,
      enter: enters.map(parseTransform),
      float: floats.map(parseTransform),
      tilt: tilts.map(parseTransform),
      tiltCount: tilts.length,
    };
  });
}

async function runScenario(browserType, name, { reducedMotion }) {
  process.stderr.write(`\n>> ${name} reduced=${reducedMotion} launching...\n`);
  const browser = await browserType.launch({ headless: true });
  /**
   * Frozen WebKit builds on older macOS reject some Playwright context
   * overrides (PushAPIEnabled). Keep the context minimal for webkit and
   * apply reduced-motion via emulateMedia instead.
   */
  let context;
  let page;
  if (name === "webkit") {
    context = await browser.newContext({ viewport: { width: 1280, height: 800 } });
    page = await context.newPage();
    await page.emulateMedia({
      reducedMotion: reducedMotion ? "reduce" : "no-preference",
    });
  } else {
    context = await browser.newContext({
      viewport: { width: 1280, height: 800 },
      reducedMotion: reducedMotion ? "reduce" : "no-preference",
      hasTouch: false,
      isMobile: false,
    });
    page = await context.newPage();
  }
  const consoleErrors = [];
  const pageErrors = [];
  page.on("console", (msg) => {
    if (msg.type() === "error") consoleErrors.push(msg.text());
  });
  page.on("pageerror", (err) => pageErrors.push(String(err)));

  const result = {
    browser: name,
    reducedMotion,
    consoleErrors,
    pageErrors,
    samples: [],
    tilt: null,
    diagnostics: null,
  };

  try {
    process.stderr.write(`   goto ${BASE}\n`);
    await page.goto(BASE, { waitUntil: "domcontentloaded", timeout: 20000 });
    await page.waitForSelector('[class*="tiltLayer"]', { timeout: 15000 });
    await sleep(250);
    result.diagnostics = await samplePage(page);
    process.stderr.write(
      `   media reduced=${result.diagnostics.reducedMotion} hoverAndFine=${result.diagnostics.hoverAndFine}\n`,
    );

    let elapsed = 0;
    for (const t of [900, 1800, 2700, 3600, 4500]) {
      await sleep(t - elapsed);
      elapsed = t;
      const snap = await samplePage(page);
      result.samples.push({
        at: t,
        floatTy: snap.float.map((f) => f?.ty ?? null),
        floatRotate: snap.float.map((f) => f?.rotate2d ?? null),
        enterOpacity: snap.enter.map((e) => e?.opacity ?? null),
      });
    }
    process.stderr.write(`   float samples: ${JSON.stringify(result.samples.map((s) => s.floatTy))}\n`);

    if (!reducedMotion) {
      const boxes = await page.evaluate(() => {
        const tilts = Array.from(document.querySelectorAll('[class*="tiltLayer"]'));
        return tilts.map((el) => {
          const r = el.getBoundingClientRect();
          return {
            x: r.left + r.width * 0.18,
            y: r.top + r.height * 0.34,
            right: r.right - 8,
            top: r.top + 24,
          };
        });
      });

      if (boxes[0]) {
        await page.mouse.move(boxes[0].x, boxes[0].y);
        await sleep(450);
        const nearMonitor = await samplePage(page);
        await page.mouse.move(
          boxes[1]?.right ?? boxes[0].right,
          boxes[1]?.top ?? boxes[0].top,
        );
        await sleep(450);
        const nearPhone = await samplePage(page);
        await page.mouse.move(24, 24);
        await sleep(650);
        const away = await samplePage(page);

        result.tilt = {
          nearMonitor: nearMonitor.tilt.map((t) => ({
            rotateX: t.rotateX,
            rotateY: t.rotateY,
            inline: t.inline,
          })),
          nearPhone: nearPhone.tilt.map((t) => ({
            rotateX: t.rotateX,
            rotateY: t.rotateY,
            inline: t.inline,
          })),
          away: away.tilt.map((t) => ({
            rotateX: t.rotateX,
            rotateY: t.rotateY,
            inline: t.inline,
          })),
          media: {
            hoverAndFine: nearMonitor.hoverAndFine,
            reducedMotion: nearMonitor.reducedMotion,
          },
        };
        process.stderr.write(
          `   tilt monitorY=${result.tilt.nearMonitor[0]?.rotateY} phoneY=${result.tilt.nearPhone[1]?.rotateY}\n`,
        );
      }
    }

    const monitorTys = result.samples.map((s) => s.floatTy[0]).filter((v) => v != null);
    const phoneTys = result.samples.map((s) => s.floatTy[1]).filter((v) => v != null);
    const monitorRange =
      monitorTys.length > 1 ? Math.max(...monitorTys) - Math.min(...monitorTys) : 0;
    const phoneRange =
      phoneTys.length > 1 ? Math.max(...phoneTys) - Math.min(...phoneTys) : 0;

    const entranceVisible = result.samples.some((s) =>
      s.enterOpacity.every((o) => o == null || Number(o) > 0.9),
    );

    let tiltResponds = null;
    if (result.tilt) {
      const m = result.tilt.nearMonitor[0];
      const p = result.tilt.nearPhone[1];
      tiltResponds =
        (Math.abs(m?.rotateY || 0) > 0.5 || Math.abs(m?.rotateX || 0) > 0.3) &&
        (Math.abs(p?.rotateY || 0) > 0.3 || Math.abs(p?.rotateX || 0) > 0.3);
    }

    result.verdict = {
      entranceAppears: entranceVisible,
      monitorFloatRangePx: +monitorRange.toFixed(3),
      phoneFloatRangePx: +phoneRange.toFixed(3),
      monitorFloatActive: reducedMotion ? monitorRange < 0.5 : monitorRange > 1.5,
      phoneFloatActive: reducedMotion ? phoneRange < 0.5 : phoneRange > 1.5,
      tiltResponds,
      reducedMotionHonored: reducedMotion ? monitorRange < 0.5 && phoneRange < 0.5 : null,
    };
  } catch (err) {
    result.fatal = String(err);
    process.stderr.write(`   FATAL ${err}\n`);
  } finally {
    await browser.close();
  }

  return result;
}

const reports = [];
for (const [name, type] of BROWSERS) {
  reports.push(await runScenario(type, name, { reducedMotion: false }));
  reports.push(await runScenario(type, name, { reducedMotion: true }));
}

process.stdout.write(JSON.stringify(reports, null, 2));
process.stderr.write("\nDone.\n");
