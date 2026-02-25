import { NextRequest, NextResponse } from "next/server";

/**
 * Next.js 16 Proxy for Internationalization
 */

const locales = ['en', 'zh'];

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // 1. Check if there is any supported locale in the pathname
  const localeSegment = pathname.split('/')[1];
  const pathnameHasLocale = locales.includes(localeSegment);

  if (pathnameHasLocale) {
    const requestHeaders = new Headers(request.headers);
    requestHeaders.set('x-next-intl-locale', localeSegment);

    const response = NextResponse.next({
      request: {
        headers: requestHeaders,
      },
    });
    return response;
  }

  // 2. Redirect if there is no locale
  const locale = 'en'; // Default
  const url = new URL(`/${locale}${pathname === '/' ? '' : pathname}`, request.url);
  return NextResponse.redirect(url);
}

export const config = {
  matcher: ['/((?!api|_next|favicon.ico).*)'],
};
