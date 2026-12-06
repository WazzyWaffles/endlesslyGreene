/**
 * Production frontend performance audit for EndlesslyGreene.
 * Lighthouse (Chrome) + Playwright multi-browser resource/CWV probes.
 *
 *   PHASE=before|after URL=http://127.0.0.1:3456/ node scripts/perf-audit.mjs
 *   ONLY_BROWSER=chromium SKIP_LIGHTHOUSE=1 ...
 */
import { chromium, firefox, webkit } from "playwright";
import { createRequire } from "node:module";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);
const lighthouseMod = require("lighthouse");
const lighthouse = lighthouseMod.default || lighthouseMod;
const chromeLauncher = require("chrome-launcher");

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const OUT_DIR = path.join(ROOT, "scripts", "perf-results");

const URL = process.env.URL || "http://127.0.0.1:3456/";
const PHASE = process.env.PHASE || "before";
const ONLY = process.env.ONLY_BROWSER || "";
const SKIP_LH = process.env.SKIP_LIGHTHOUSE === "1";

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

function withTimeout(promise, ms, label) {
  return Promise.race([
    promise,
    new Promise((_, reject) =>
      setTimeout(() => reject(new Error(`timeout:${label}:${ms}ms`)), ms),
    ),
  ]);
}

async function collectPlaywrightProbe(browserType, name) {
  process.stderr.write(`Playwright probe: ${name}...\n`);
  const browser = await browserType.launch({ headless: true });

  let context;
  let page;
  // Frozen WebKit on older macOS rejects some Playwright context overrides.
  if (name === "webkit") {
    context = await browser.newContext({
      viewport: { width: 1365, height: 900 },
    });
    page = await context.newPage();
  } else {
    context = await browser.newContext({
      viewport: { width: 1365, height: 900 },
      deviceScaleFactor: 1,
    });
    page = await context.newPage();
  }
  page.setDefaultTimeout(25000);

  const responses = [];
  page.on("response", (res) => {
    const req = res.request();
    const headers = res.headers();
    responses.push({
      url: res.url(),
      status: res.status(),
      resourceType: req.resourceType(),
      contentType: headers["content-type"] || "",
      contentLength: Number(headers["content-length"] || 0) || null,
    });
  });

  const started = Date.now();
  // networkidle hangs on WebKit with persistent connections / fonts — avoid it.
  await page.goto(URL, {
    waitUntil: name === "webkit" ? "load" : "domcontentloaded",
    timeout: 30000,
  });
  await sleep(name === "webkit" ? 3500 : 2800);
  const navMs = Date.now() - started;

  const metrics = await page.evaluate(() => {
    const paint = performance.getEntriesByType("paint");
    const nav = performance.getEntriesByType("navigation")[0];
    const resources = performance.getEntriesByType("resource");

    let lcp = null;
    try {
      const entries = performance.getEntriesByType("largest-contentful-paint");
      if (entries.length) lcp = entries[entries.length - 1].startTime;
    } catch {}

    let cls = 0;
    try {
      for (const e of performance.getEntriesByType("layout-shift")) {
        if (!e.hadRecentInput) cls += e.value;
      }
    } catch {}

    const images = [...document.images].map((img) => ({
      src: img.currentSrc || img.src,
      naturalWidth: img.naturalWidth,
      naturalHeight: img.naturalHeight,
      displayWidth: Math.round(img.getBoundingClientRect().width),
      displayHeight: Math.round(img.getBoundingClientRect().height),
      loading: img.getAttribute("loading") || "",
      fetchPriority:
        img.getAttribute("fetchpriority") || img.fetchPriority || "",
      decoding: img.getAttribute("decoding") || "",
      complete: img.complete,
    }));

    const sumBy = (pred) =>
      resources
        .filter(pred)
        .reduce((s, r) => s + (r.transferSize || r.encodedBodySize || 0), 0);

    const thirdParty = resources
      .filter((r) => {
        try {
          const host = new URL(r.name).hostname;
          return host && host !== location.hostname && host !== "127.0.0.1";
        } catch {
          return false;
        }
      })
      .map((r) => ({
        url: r.name,
        transferSize: r.transferSize || r.encodedBodySize || 0,
        type: r.initiatorType,
      }));

    return {
      fcp:
        paint.find((p) => p.name === "first-contentful-paint")?.startTime ??
        null,
      lcp,
      cls,
      ttfb: nav?.responseStart ?? null,
      domContentLoaded: nav?.domContentLoadedEventEnd ?? null,
      loadEvent: nav?.loadEventEnd ?? null,
      transferSizeTotal: resources.reduce(
        (s, r) => s + (r.transferSize || 0),
        0,
      ),
      jsBytes: sumBy(
        (r) => r.initiatorType === "script" || /\.js(\?|$)/.test(r.name),
      ),
      cssBytes: sumBy(
        (r) =>
          (r.initiatorType === "link" && /\.css/.test(r.name)) ||
          /\.css(\?|$)/.test(r.name),
      ),
      imgBytes: sumBy(
        (r) =>
          r.initiatorType === "img" ||
          /\.(png|jpe?g|webp|avif|gif|svg)(\?|$)/i.test(r.name),
      ),
      fontBytes: sumBy(
        (r) =>
          /\.(woff2?|ttf|otf)(\?|$)/i.test(r.name) ||
          /fonts\.gstatic|fonts\.googleapis/.test(r.name),
      ),
      resourceCount: resources.length,
      images,
      thirdParty,
      heroSrc: images
        .filter((i) =>
          /studio-display|iphone-atelier|devices\//.test(i.src),
        )
        .map((i) => ({
          src: i.src.split("/").pop(),
          natural: `${i.naturalWidth}x${i.naturalHeight}`,
          display: `${i.displayWidth}x${i.displayHeight}`,
          loading: i.loading,
          fetchPriority: i.fetchPriority,
        })),
    };
  });

  // Light interaction delay proxy (INP unavailable in lab without real input pipeline)
  let interactionDelay = null;
  try {
    interactionDelay = await page.evaluate(async () => {
      const cta = document.querySelector('a[href="#work"]');
      if (!cta) return null;
      const t0 = performance.now();
      cta.dispatchEvent(new PointerEvent("pointerdown", { bubbles: true }));
      cta.dispatchEvent(new PointerEvent("pointerup", { bubbles: true }));
      await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
      return performance.now() - t0;
    });
  } catch {}

  // Mobile viewport
  let mobile = null;
  try {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.reload({
      waitUntil: name === "webkit" ? "load" : "domcontentloaded",
      timeout: 30000,
    });
    await sleep(2500);
    mobile = await page.evaluate(() => {
      const paint = performance.getEntriesByType("paint");
      let lcp = null;
      try {
        const entries = performance.getEntriesByType("largest-contentful-paint");
        if (entries.length) lcp = entries[entries.length - 1].startTime;
      } catch {}
      let cls = 0;
      try {
        for (const e of performance.getEntriesByType("layout-shift")) {
          if (!e.hadRecentInput) cls += e.value;
        }
      } catch {}
      return {
        fcp:
          paint.find((p) => p.name === "first-contentful-paint")?.startTime ??
          null,
        lcp,
        cls,
        images: [...document.images].map((img) => ({
          src: (img.currentSrc || img.src).split("/").pop(),
          displayWidth: Math.round(img.getBoundingClientRect().width),
          naturalWidth: img.naturalWidth,
          loading: img.getAttribute("loading") || "",
        })),
      };
    });
  } catch (err) {
    mobile = { fatal: String(err?.message || err) };
  }

  let renderProbe = null;
  if (name === "chromium") {
    try {
      await page.setViewportSize({ width: 1365, height: 900 });
      await page.reload({ waitUntil: "domcontentloaded", timeout: 30000 });
      await sleep(2000);
      renderProbe = await page.evaluate(async () => {
        const frameCosts = [];
        let last = performance.now();
        let frames = 0;
        await new Promise((resolve) => {
          const tick = (t) => {
            frameCosts.push(t - last);
            last = t;
            frames += 1;
            if (frames < 40) requestAnimationFrame(tick);
            else resolve();
          };
          requestAnimationFrame(tick);
          const scene =
            document.querySelector("[class*='scene']") || document.body;
          const rect = scene.getBoundingClientRect();
          for (let i = 0; i < 24; i++) {
            window.dispatchEvent(
              new PointerEvent("pointermove", {
                clientX: rect.left + (rect.width * i) / 23,
                clientY: rect.top + rect.height * 0.4,
                bubbles: true,
                pointerType: "mouse",
              }),
            );
          }
        });
        const avg =
          frameCosts.reduce((a, b) => a + b, 0) / Math.max(1, frameCosts.length);
        return {
          frames: frameCosts.length,
          avgFrameMs: avg,
          maxFrameMs: Math.max(...frameCosts),
        };
      });
    } catch (err) {
      renderProbe = { fatal: String(err?.message || err) };
    }
  }

  const imageResponses = responses.filter((r) => r.resourceType === "image");
  const scriptResponses = responses.filter((r) => r.resourceType === "script");
  const fontResponses = responses.filter(
    (r) =>
      r.resourceType === "font" ||
      /font|woff|gstatic/.test(r.url + r.contentType),
  );
  const thirdPartyHosts = [
    ...new Set(
      responses
        .map((r) => {
          try {
            return new URL(r.url).hostname;
          } catch {
            return null;
          }
        })
        .filter((h) => h && h !== "127.0.0.1" && h !== "localhost"),
    ),
  ];

  await browser.close();

  return {
    browser: name,
    navMs,
    desktop: { ...metrics, interactionDelay },
    mobile,
    renderProbe,
    network: {
      responseCount: responses.length,
      imageBytes: imageResponses.reduce(
        (s, r) => s + (r.contentLength || 0),
        0,
      ),
      scriptBytes: scriptResponses.reduce(
        (s, r) => s + (r.contentLength || 0),
        0,
      ),
      fontBytes: fontResponses.reduce((s, r) => s + (r.contentLength || 0), 0),
      images: imageResponses.map((r) => ({
        url: r.url.split("/").slice(-2).join("/"),
        bytes: r.contentLength,
        type: r.contentType,
      })),
      scripts: scriptResponses.map((r) => ({
        url: r.url.split("/").slice(-1)[0],
        bytes: r.contentLength,
      })),
      thirdPartyHosts,
    },
  };
}

async function runLighthouse(formFactor) {
  process.stderr.write(`Lighthouse ${formFactor}...\n`);
  const chrome = await chromeLauncher.launch({
    chromePath:
      "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    chromeFlags: ["--headless=new", "--no-sandbox", "--disable-gpu"],
  });
  try {
    const options = {
      logLevel: "error",
      output: "json",
      onlyCategories: ["performance"],
      port: chrome.port,
      formFactor,
      screenEmulation:
        formFactor === "mobile"
          ? undefined
          : {
              mobile: false,
              width: 1350,
              height: 940,
              deviceScaleFactor: 1,
              disabled: false,
            },
      throttlingMethod: "simulate",
    };
    const runnerResult = await lighthouse(URL, options);
    const lhr = runnerResult.lhr;
    const audits = lhr.audits;
    const pick = (id) => {
      const a = audits[id];
      if (!a) return null;
      return {
        score: a.score,
        displayValue: a.displayValue || null,
        numericValue: a.numericValue ?? null,
      };
    };
    return {
      formFactor,
      performanceScore: Math.round((lhr.categories.performance?.score || 0) * 100),
      metrics: {
        FCP: pick("first-contentful-paint"),
        LCP: pick("largest-contentful-paint"),
        TBT: pick("total-blocking-time"),
        CLS: pick("cumulative-layout-shift"),
        SI: pick("speed-index"),
        TTI: pick("interactive"),
        INP: pick("interaction-to-next-paint"),
      },
      opportunities: [
        "unused-javascript",
        "unused-css-rules",
        "modern-image-formats",
        "uses-responsive-images",
        "uses-optimized-images",
        "offscreen-images",
        "render-blocking-resources",
        "prioritize-lcp-image",
        "font-display",
        "third-party-summary",
        "bootup-time",
        "mainthread-work-breakdown",
        "total-byte-weight",
        "legacy-javascript",
      ]
        .map((id) => {
          const a = audits[id];
          if (!a || a.score == null || a.score >= 0.9) return null;
          return {
            id,
            title: a.title,
            score: a.score,
            displayValue: a.displayValue || null,
            numericValue: a.numericValue ?? null,
            wasteBytes: a.details?.overallSavingsBytes ?? null,
          };
        })
        .filter(Boolean),
      diagnostics: {
        lcpElement:
          audits["largest-contentful-paint-element"]?.details?.items?.[0] ??
          null,
        networkRequests:
          audits["network-requests"]?.details?.items?.length ?? null,
      },
    };
  } finally {
    await chrome.kill();
  }
}

async function main() {
  await mkdir(OUT_DIR, { recursive: true });
  const browsers = [
    ["chromium", chromium],
    ["firefox", firefox],
    ["webkit", webkit],
  ].filter(([name]) => !ONLY || ONLY === name);

  const playwrightResults = [];
  for (const [name, type] of browsers) {
    try {
      const result = await withTimeout(
        collectPlaywrightProbe(type, name),
        90000,
        name,
      );
      playwrightResults.push(result);
    } catch (err) {
      playwrightResults.push({
        browser: name,
        fatal: String(err?.message || err),
      });
      process.stderr.write(`  ${name} failed: ${err?.message || err}\n`);
    }
  }

  let lighthouseDesktop = null;
  let lighthouseMobile = null;
  if (!SKIP_LH && (!ONLY || ONLY === "chromium")) {
    try {
      lighthouseDesktop = await withTimeout(
        runLighthouse("desktop"),
        120000,
        "lh-desktop",
      );
    } catch (err) {
      lighthouseDesktop = { fatal: String(err?.message || err) };
    }
    try {
      lighthouseMobile = await withTimeout(
        runLighthouse("mobile"),
        120000,
        "lh-mobile",
      );
    } catch (err) {
      lighthouseMobile = { fatal: String(err?.message || err) };
    }
  }

  const report = {
    phase: PHASE,
    url: URL,
    capturedAt: new Date().toISOString(),
    lighthouse: { desktop: lighthouseDesktop, mobile: lighthouseMobile },
    playwright: playwrightResults,
  };

  const outPath = path.join(OUT_DIR, `${PHASE}.json`);
  await writeFile(outPath, JSON.stringify(report, null, 2));
  process.stderr.write(`Wrote ${outPath}\n`);
  console.log(
    JSON.stringify(
      {
        phase: PHASE,
        desktopScore: lighthouseDesktop?.performanceScore,
        mobileScore: lighthouseMobile?.performanceScore,
        desktopLCP: lighthouseDesktop?.metrics?.LCP?.displayValue,
        mobileLCP: lighthouseMobile?.metrics?.LCP?.displayValue,
        desktopCLS: lighthouseDesktop?.metrics?.CLS?.displayValue,
        mobileCLS: lighthouseMobile?.metrics?.CLS?.displayValue,
        desktopINP: lighthouseDesktop?.metrics?.INP?.displayValue,
        mobileINP: lighthouseMobile?.metrics?.INP?.displayValue,
        opportunities: (lighthouseDesktop?.opportunities || [])
          .slice(0, 10)
          .map((o) => `${o.id}${o.wasteBytes ? `~${Math.round(o.wasteBytes / 1024)}kb` : ""}`),
        browsers: playwrightResults.map((r) =>
          r.fatal
            ? `${r.browser}:FAIL`
            : `${r.browser}:img=${Math.round((r.desktop?.imgBytes || 0) / 1024)}kb`,
        ),
        outPath,
      },
      null,
      2,
    ),
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
