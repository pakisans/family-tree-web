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
  const refreshToken = req.cookies.get('rt')?.value;

  if (!refreshToken) {
    return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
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
    const response = NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
    response.cookies.set('rt', '', { httpOnly: true, secure: COOKIE_OPTS.secure, sameSite: COOKIE_OPTS.sameSite, path: '/', maxAge: 0 });
    response.cookies.set('_ui', '', { ...COOKIE_OPTS, maxAge: 0 });
    return response;
  }

  const data = (await backendRes.json()) as BackendAuthResponseDto;
  const { accessToken, refreshToken: newRt, userId, email, firstName, lastName, roles } = data;

  const response = NextResponse.json(
    { accessToken, user: { userId, email, firstName, lastName, roles } },
    { status: 200 },
  );

  response.cookies.set('rt', newRt, { httpOnly: true, ...COOKIE_OPTS });
  response.cookies.set('_ui', JSON.stringify({ firstName, lastName, email }), COOKIE_OPTS);

  return response;
}
