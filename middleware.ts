import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Canonical host is the non-www apex domain (see data/site.ts SITE_URL).
// TODO: confirm this is the domain the client actually wants to use as
// canonical before launch — update both here and in data/site.ts together.
const CANONICAL_HOST = "tattvamurbanrealty.com";

export function middleware(request: NextRequest) {
  const host = request.headers.get("host") ?? "";
  const hostname = host.split(":")[0];

  if (hostname === `www.${CANONICAL_HOST}`) {
    const url = request.nextUrl.clone();
    url.hostname = CANONICAL_HOST;
    url.protocol = "https";
    return NextResponse.redirect(url, 301);
  }

  const response = NextResponse.next();
  response.headers.set("X-Content-Type-Options", "nosniff");
  response.headers.set("X-Frame-Options", "DENY");
  response.headers.set("X-XSS-Protection", "1; mode=block");
  response.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  return response;
}

export const config = {
  matcher: "/:path*",
};
