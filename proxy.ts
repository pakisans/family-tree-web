/**
 * Next.js Middleware — i18n locale routing + auth route protection.
 *
 * Runs on the Edge. Does NOT call the backend.
 *
 * Strategy:
 * - Public locale routes (/sr/*, /en/*) — handled by next-intl middleware
 * - /app/* routes — auth guard via httpOnly refresh token cookie presence
 * - /api/* routes — pass through
 *
 * Auth rules:
 * - /app/login, /app/register → if cookie present, redirect to /app/dashboard
 * - /app/* (except auth pages) → if no cookie, redirect to /app/login
 * - /app/admin/* → allowed through; SuperAdmin check happens in admin layout
 */

import createMiddleware from 'next-intl/middleware';
import { type NextRequest, NextResponse } from 'next/server';
import { routing } from './src/i18n/routing';

const AUTH_COOKIE = 'rt';

const intlMiddleware = createMiddleware(routing);

const PUBLIC_APP_PATHS = [
  '/app/login',
  '/app/register',
  '/app/accept-invitation',
];

function isProtectedAppPath(pathname: string): boolean {
  return (
    pathname.startsWith('/app/') &&
    !PUBLIC_APP_PATHS.some((p) => pathname.startsWith(p))
  );
}

function isAuthOnlyPath(pathname: string): boolean {
  return PUBLIC_APP_PATHS.some((p) => pathname.startsWith(p));
}

export default function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // Pass API routes through immediately
  if (pathname.startsWith('/api/')) {
    return NextResponse.next();
  }

  // Auth guard for /app/* routes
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

  // All other routes — let next-intl handle locale detection/redirection
  return intlMiddleware(req);
}

export const config = {
  matcher: [
    // Match all paths except static files and Next.js internals
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
};
