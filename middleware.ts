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
  if (process.env.NODE_ENV !== "production") {
    return NextResponse.next();
  }

  if (isBlockedPath(request.nextUrl.pathname)) {
    return new NextResponse("Not Found", {
      status: 404,
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "X-Robots-Tag": "noindex, nofollow",
        "Cache-Control": "no-store",
      },
    });
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/prototypes/:path*", "/screen/:path*"],
};
