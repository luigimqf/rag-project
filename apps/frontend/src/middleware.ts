import { type NextRequest, NextResponse } from "next/server";
import {
  AUTHENTICATED_REDIRECT,
  UNAUTHENTICATED_REDIRECT,
} from "@/modules/auth/constants/route-access";
import { CALLBACK_URL_PARAM, SESSION_COOKIE } from "@/modules/auth/constants/session";
import { getRouteAccess } from "@/modules/auth/utils/route-access";

export function middleware(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const access = getRouteAccess(pathname);
  const isAuthenticated = request.cookies.has(SESSION_COOKIE);

  if (access === "guest" && isAuthenticated) {
    return NextResponse.redirect(new URL(AUTHENTICATED_REDIRECT, request.url));
  }

  if (access === "protected" && !isAuthenticated) {
    const loginUrl = new URL(UNAUTHENTICATED_REDIRECT, request.url);
    loginUrl.searchParams.set(CALLBACK_URL_PARAM, `${pathname}${search}`);

    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico)$).*)",
  ],
};
