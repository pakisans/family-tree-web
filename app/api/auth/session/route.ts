/**
 * Session bootstrap endpoint.
 *
 * Called once on app mount by AuthProvider.
 * Reads the httpOnly refresh token cookie, calls the backend refresh,
 * and returns { accessToken, user } — same shape as login.
 *
 * Returns 401 if no valid refresh token exists.
 */

import { NextRequest, NextResponse } from 'next/server';
import type { BackendAuthResponseDto } from '@/types/auth.types';

const API_BASE = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:5000';

export async function GET(req: NextRequest) {
  const refreshToken = req.cookies.get('rt')?.value;

  if (!refreshToken) {
    return NextResponse.json({ message: 'No session' }, { status: 401 });
  }

  let backendRes: Response;
  try {
    backendRes = await fetch(`${API_BASE}/api/auth/refresh`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ refreshToken }),
    });
  } catch {
    return NextResponse.json({ message: 'Backend nedostupan.' }, { status: 503 });
  }

  if (!backendRes.ok) {
    const response = NextResponse.json({ message: 'Session expired' }, { status: 401 });
    response.cookies.set('rt', '', {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      path: '/',
      maxAge: 0,
    });
    return response;
  }

  const data = await backendRes.json() as BackendAuthResponseDto;

  const response = NextResponse.json(
    { accessToken: data.accessToken, user: { userId: data.userId, email: data.email, roles: data.roles } },
    { status: 200 }
  );

  // Rotate the refresh token
  response.cookies.set('rt', data.refreshToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    path: '/',
    maxAge: 60 * 60 * 24 * 30,
  });

  return response;
}
