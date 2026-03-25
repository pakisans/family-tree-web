import { NextResponse } from 'next/server';

const CLEAR_OPTS = {
  secure: process.env.NODE_ENV === 'production',
  sameSite: 'strict' as const,
  path: '/',
  maxAge: 0,
};

export async function POST() {
  const response = NextResponse.json({ ok: true }, { status: 200 });
  response.cookies.set('rt', '', { httpOnly: true, ...CLEAR_OPTS });
  response.cookies.set('_ui', '', CLEAR_OPTS);
  return response;
}
