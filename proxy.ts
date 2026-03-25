import createMiddleware from 'next-intl/middleware';
import { type NextRequest, NextResponse } from 'next/server';
import { routing } from './src/i18n/routing';

const AUTH_COOKIE = 'rt';

const intlMiddleware = createMiddleware(routing);

const PUBLIC_APP_PATHS = [
  '/app/login',
  '/app/register',
];

const AUTH_REDIRECT_PATHS = ['/app/login', '/app/register'];

function isProtectedAppPath(pathname: string): boolean {
  return (
    pathname.startsWith('/app/') &&
    !PUBLIC_APP_PATHS.some((p) => pathname.startsWith(p))
  );
}

function isAuthOnlyPath(pathname: string): boolean {
  return AUTH_REDIRECT_PATHS.some((p) => pathname.startsWith(p));
}

export default function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  if (pathname.startsWith('/api/')) {
    return NextResponse.next();
  }

  if (pathname.startsWith('/app/')) {
    const hasRefreshCookie = req.cookies.has(AUTH_COOKIE);

    if (isAuthOnlyPath(pathname) && hasRefreshCookie) {
      return NextResponse.redirect(new URL('/app/dashboard', req.url));
    }

    if (isProtectedAppPath(pathname) && !hasRefreshCookie) {
      const loginUrl = new URL('/app/login', req.url);
      loginUrl.searchParams.set('from', pathname);
      return NextResponse.redirect(loginUrl);
    }

    return NextResponse.next();
  }

  return intlMiddleware(req);
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
};
