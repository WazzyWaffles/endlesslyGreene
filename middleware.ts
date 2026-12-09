import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

/**
 * Hide internal art-direction and static HTML mockups from public production.
 * Local `next dev` still serves them for design work.
 */
const BLOCKED_IN_PRODUCTION = ["/prototypes", "/screen"] as const;

function isBlockedPath(pathname: string): boolean {
  return BLOCKED_IN_PRODUCTION.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`),
  );
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (process.env.NODE_ENV === "production" && isBlockedPath(pathname)) {
    return new NextResponse("Not Found", {
      status: 404,
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "X-Robots-Tag": "noindex, nofollow",
        "Cache-Control": "no-store",
        "X-Frame-Options": "DENY",
      },
    });
  }

  const response = NextResponse.next();
  // Portfolio embeds must be frameable on this origin; everything else stays locked down.
  response.headers.set(
    "X-Frame-Options",
    pathname.startsWith("/embed/") ? "SAMEORIGIN" : "DENY",
  );
  return response;
}

export const config = {
  matcher: [
    "/prototypes/:path*",
    "/screen/:path*",
    "/embed/:path*",
    /*
      Apply X-Frame-Options site-wide without touching Next internals or static binaries.
    */
    "/((?!_next/static|_next/image|.*\\.(?:ico|png|jpg|jpeg|gif|webp|avif|svg|css|js|map|txt|xml|woff2?)$).*)",
  ],
};
