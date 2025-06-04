import { NextResponse, type NextRequest } from "next/server"

import { auth0 } from "@/lib/auth0"

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const authRes = await auth0.middleware(request)

  if (pathname.startsWith("/auth")) {
    return authRes
  }

  const session = await auth0.getSession(request)

  if (!session && pathname !== '/') {
    const returnTo = request.nextUrl.pathname
    return NextResponse.redirect(new URL(`/auth/login?returnTo=${returnTo}`, request.nextUrl.origin))
  }
  
  return authRes
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.png, sitemap.xml, robots.txt (metadata files)
     * - images/ (static images including logos)
     */
    "/((?!_next/static|_next/image|favicon\\.png|sitemap\\.xml|robots\\.txt|images/).*)",
  ],
}
