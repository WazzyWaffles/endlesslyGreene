import { NextResponse } from "next/server";
import {
  isWorkPreviewSlug,
  workPreviews,
} from "../../../../lib/work-previews";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const EMBED_STYLE = `
html, body {
  overflow: hidden !important;
  scrollbar-width: none;
}
html::-webkit-scrollbar, body::-webkit-scrollbar { width: 0; height: 0; }
body {
  margin: 0;
  transform: translate3d(0, 0, 0);
  will-change: transform;
}
.demo-banner { display: none !important; }
/*
  Keep reveal motion alive inside portfolio miniatures.
  Parent pan updates body transform every frame; child fades only play
  cleanly while that transform is resting on a section stop.
*/
html body [data-reveal]:not(.is-visible) {
  opacity: 0 !important;
  transform: translateY(22px) !important;
  filter: none !important;
  transition: opacity 1.15s ease, transform 1.15s ease !important;
}
html body [data-reveal].is-visible {
  opacity: 1 !important;
  transform: none !important;
  transition: opacity 1.15s ease, transform 1.15s ease !important;
}
`.trim();

function withAbsoluteBase(html: string, baseHref: string): string {
  if (/<base\b/i.test(html)) {
    return html.replace(
      /<base\b[^>]*>/i,
      `<base href="${baseHref}" />`,
    );
  }

  if (/<head\b[^>]*>/i.test(html)) {
    return html.replace(
      /<head\b[^>]*>/i,
      (open) => `${open}\n  <base href="${baseHref}" />`,
    );
  }

  return `<base href="${baseHref}" />\n${html}`;
}

function withEmbedChrome(html: string): string {
  const styleTag = `<style data-eg-embed>${EMBED_STYLE}</style>`;
  if (/<\/head>/i.test(html)) {
    return html.replace(/<\/head>/i, `${styleTag}</head>`);
  }
  return `${styleTag}${html}`;
}

export async function GET(
  _request: Request,
  context: { params: Promise<{ slug: string }> },
) {
  const { slug } = await context.params;
  if (!isWorkPreviewSlug(slug)) {
    return new NextResponse("Not Found", { status: 404 });
  }

  const preview = workPreviews[slug];
  let upstream: Response;
  try {
    upstream = await fetch(preview.upstream, {
      headers: {
        Accept: "text/html,application/xhtml+xml",
        "User-Agent":
          "EndlesslyGreenePortfolioEmbed/1.0 (+https://www.endlesslygreene.com)",
      },
      next: { revalidate: 3600 },
    });
  } catch {
    return new NextResponse("Preview unavailable", { status: 502 });
  }

  if (!upstream.ok) {
    return new NextResponse("Preview unavailable", { status: 502 });
  }

  const raw = await upstream.text();
  const html = withEmbedChrome(withAbsoluteBase(raw, preview.baseHref));

  return new NextResponse(html, {
    status: 200,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "X-Frame-Options": "SAMEORIGIN",
      "Content-Security-Policy": "frame-ancestors 'self'",
      "X-Robots-Tag": "noindex, nofollow",
      "Cache-Control": "no-store",
      "Referrer-Policy": "strict-origin-when-cross-origin",
    },
  });
}
