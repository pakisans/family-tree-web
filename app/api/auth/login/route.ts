/**
 * BFF Login handler.
 *
 * Proxies to backend POST /api/auth/login.
 * Backend returns BackendAuthResponseDto: { accessToken, refreshToken, userId, email, roles }.
 * We store refreshToken in an httpOnly cookie, forward { accessToken, user } to the browser.
 */

import { NextRequest, NextResponse } from 'next/server';
import type { BackendAuthResponseDto } from '@/types/auth.types';

const API_BASE = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:5000';

export async function POST(req: NextRequest) {
  const body = await req.json();

  let backendRes: Response;
  try {
    backendRes = await fetch(`${API_BASE}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
  } catch {
    return NextResponse.json({ message: 'Backend nedostupan.' }, { status: 503 });
  }

  const data = await backendRes.json();

  if (!backendRes.ok) {
    return NextResponse.json(data, { status: backendRes.status });
  }

  const { accessToken, refreshToken, userId, email, roles } = data as BackendAuthResponseDto;

  const response = NextResponse.json(
    { accessToken, user: { userId, email, roles } },
    { status: 200 }
  );

  response.cookies.set('rt', refreshToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    path: '/',
    maxAge: 60 * 60 * 24 * 30, // 30 days
  });

  return response;
}
