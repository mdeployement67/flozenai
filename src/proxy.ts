import { NextRequest, NextResponse } from "next/server";

const STATIC_REDIRECTS: Record<string, { target: string; status: 301 | 302 }> = {
  "/blogs": { target: "/blog", status: 301 },
  "/home": { target: "/", status: 301 },
  "/index.html": { target: "/", status: 301 },
  "/industry/real-estate": { target: "/industries/real-estate", status: 301 },
  "/industry/manufacturing": { target: "/industries/manufacturing", status: 301 },
  "/industry/healthcare": { target: "/industries/healthcare", status: 301 },
  "/industry/optical": { target: "/industries/optical", status: 301 },
  "/industry/travel": { target: "/industries/travel", status: 301 },
  "/industry/corporate-sales": { target: "/industries/corporate-sales", status: 301 },
  "/industry/hrms": { target: "/industries/hrms", status: 301 },
};

export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;

  // Normalize trailing slash on non-root page routes cleanly with 301
  if (
    pathname.length > 1 &&
    pathname.endsWith("/") &&
    !pathname.startsWith("/api/") &&
    !pathname.startsWith("/_next/")
  ) {
    const cleanUrl = request.nextUrl.clone();
    cleanUrl.pathname = pathname.slice(0, -1);
    return NextResponse.redirect(cleanUrl, { status: 301 });
  }

  // Canonical static redirects
  const rule = STATIC_REDIRECTS[pathname.toLowerCase()];
  if (rule) {
    const dest = request.nextUrl.clone();
    dest.pathname = rule.target;
    dest.search = search;
    return NextResponse.redirect(dest, { status: rule.status });
  }

  const response = NextResponse.next();

  // Security headers
  response.headers.set("X-Content-Type-Options", "nosniff");
  response.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  response.headers.set("X-Frame-Options", "SAMEORIGIN");

  // Hard HTTP-level noindex protection on admin, login & API paths
  if (
    pathname.startsWith("/admin") ||
    pathname === "/login" ||
    pathname.startsWith("/api/")
  ) {
    response.headers.set("X-Robots-Tag", "noindex, nofollow, noarchive");
  }

  return response;
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|images/|videos/).*)",
  ],
};
