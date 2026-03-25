import { NextRequest, NextResponse } from 'next/server';
import type { BackendAuthResponseDto } from '@/types/auth.types';

const API_BASE = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:5000';

const COOKIE_OPTS = {
  secure: process.env.NODE_ENV === 'production',
  sameSite: 'strict' as const,
  path: '/',
  maxAge: 60 * 60 * 24 * 30,
};

export async function POST(req: NextRequest) {
  const body = await req.json();

  let backendRes: Response;
  try {
    backendRes = await fetch(`${API_BASE}/api/auth/register`, {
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

  const { accessToken, refreshToken, userId, email, firstName, lastName, roles } =
    data as BackendAuthResponseDto;

  const response = NextResponse.json(
    { accessToken, user: { userId, email, firstName, lastName, roles } },
    { status: 201 },
  );

  response.cookies.set('rt', refreshToken, { httpOnly: true, ...COOKIE_OPTS });
  response.cookies.set('_ui', JSON.stringify({ firstName, lastName, email }), COOKIE_OPTS);

  return response;
}
