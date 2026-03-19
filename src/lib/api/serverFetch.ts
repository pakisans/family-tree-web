/**
 * Server-side fetch utility for Server Components (RSC).
 *
 * Used ONLY in public server-rendered pages.
 * Does NOT use Axios — uses native fetch for ISR/cache control.
 * Never attaches an auth token (public data only).
 */

const API_BASE = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:5000';

export class ServerFetchError extends Error {
  constructor(
    public statusCode: number,
    message: string
  ) {
    super(message);
    this.name = 'ServerFetchError';
  }
}

interface FetchOptions {
  /** Next.js revalidation in seconds. Default: 3600 (1 hour) */
  revalidate?: number | false;
  tags?: string[];
}

export async function serverFetch<T>(
  pathOrUrl: string,
  options: FetchOptions = {}
): Promise<T> {
  const { revalidate = 3600, tags } = options;

  // Accept either a full URL or a path-only string
  const url = pathOrUrl.startsWith('http') ? pathOrUrl : `${API_BASE}${pathOrUrl}`;

  const res = await fetch(url, {
    next: {
      revalidate: revalidate === false ? undefined : revalidate,
      tags,
    },
    headers: { 'Content-Type': 'application/json' },
  });

  if (!res.ok) {
    throw new ServerFetchError(res.status, await res.text().catch(() => 'Fetch failed'));
  }

  return res.json() as Promise<T>;
}

/** Convenience: fetch with no caching (dynamic, always fresh) */
export function serverFetchDynamic<T>(path: string): Promise<T> {
  return serverFetch<T>(path, { revalidate: false });
}
