/**
 * BFF Accept Invitation handler.
 *
 * Proxies to backend POST /api/auth/accept-invitation.
 * Backend returns BackendAuthResponseDto; BFF sets httpOnly cookie and returns SessionDto.
 */

import { NextRequest, NextResponse } from 'next/server';
import type { BackendAuthResponseDto } from '@/types/auth.types';

const API_BASE = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:5000';

export async function POST(req: NextRequest) {
  const body = await req.json();

  let backendRes: Response;
  try {
    backendRes = await fetch(`${API_BASE}/api/auth/accept-invitation`, {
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
    maxAge: 60 * 60 * 24 * 30,
  });

  return response;
}
