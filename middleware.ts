import { NextRequest, NextResponse } from "next/server"

/**
 * Keep middleware minimal. Locale prefixing for English is handled by
 * next.config rewrites/redirects so unprefixed URLs stay canonical.
 * This file still strips accidental /en prefixes if a client hits them
 * before config redirects apply in some edge cases.
 */
export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  if (pathname === "/en" || pathname.startsWith("/en/")) {
    const url = request.nextUrl.clone()
    url.pathname = pathname.replace(/^\/en/, "") || "/"
    return NextResponse.redirect(url)
  }

  return NextResponse.next()
}

export const config = {
  matcher: ["/en", "/en/:path*"],
}
