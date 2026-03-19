import type { NormalizedError } from '@/types/api.types';

// ── Backend error code → Serbian message ─────────────────────────────────────

/**
 * Maps backend error codes (BASE_XXXX, AUTH_XXXX, …) to user-friendly Serbian strings.
 * Add new domains here as the backend grows.
 */
const ERROR_CODE_MESSAGES: Record<string, string> = {
  // ── BASE errors ──────────────────────────────────────────────────────────
  BASE_0001: 'Traženi podatak nije pronađen.',
  BASE_0002: 'Ovaj podatak već postoji.',
  BASE_0003: 'Zahtev nije ispravan. Proverite unos i pokušajte ponovo.',
  BASE_0004: 'Niste prijavljeni. Molimo prijavite se.',
  BASE_0005: 'Nemate dozvolu za ovu akciju.',
  BASE_0006: 'Potrebna je autentikacija.',
  BASE_0007: 'Nedostaju obavezni podaci.',
  BASE_0008: 'Greška na serveru. Pokušajte ponovo za trenutak.',

  // ── AUTH errors ──────────────────────────────────────────────────────────
  AUTH_0001: 'Pogrešan email ili lozinka.',
  AUTH_0002: 'Korisnik sa ovim emailom već postoji.',
  AUTH_0003: 'Sesija je nevažeća. Prijavite se ponovo.',
  AUTH_0004: 'Sesija je istekla. Prijavite se ponovo.',
  AUTH_0005: 'Pozivnica je istekla ili više nije važeća.',
  AUTH_0006: 'Korisnik sa ovom email adresom ne postoji.',
  AUTH_0007: 'Greška pri konfiguraciji sistema. Kontaktirajte podršku.',
  AUTH_0008: 'Vaš nalog je deaktiviran. Kontaktirajte podršku.',
};

// ── HTTP status code fallbacks ────────────────────────────────────────────────

const STATUS_MESSAGES: Record<number, string> = {
  400: 'Podaci koje ste uneli nisu ispravni. Proverite unos i pokušajte ponovo.',
  401: 'Vaša sesija je istekla. Molimo prijavite se ponovo.',
  403: 'Nemate dozvolu za ovu akciju.',
  404: 'Traženi podatak nije pronađen.',
  409: 'Ovaj podatak već postoji.',
  422: 'Uneseni podaci nisu u ispravnom formatu.',
  429: 'Previše pokušaja. Sačekajte trenutak, pa pokušajte ponovo.',
  500: 'Greška na serveru. Pokušajte ponovo za trenutak.',
  502: 'Servis trenutno nije dostupan. Pokušajte ponovo.',
  503: 'Servis je privremeno nedostupan. Pokušajte za koji minut.',
};

// ── Main resolver ─────────────────────────────────────────────────────────────

/**
 * Returns a user-friendly Serbian error message.
 *
 * Priority:
 * 1. Backend error code (AUTH_0001, BASE_0003, …) → specific Serbian string
 * 2. 5xx → generic server error (never expose internals)
 * 3. HTTP status code → generic status-based string
 * 4. Caller's fallback
 */
export function getErrorMessage(error: unknown, fallback?: string): string {
  const e = error as Partial<NormalizedError> | null | undefined;

  if (!e || typeof e !== 'object') {
    return fallback ?? 'Došlo je do neočekivane greške.';
  }

  const { statusCode = 0, errorCode } = e;

  // Network / CORS / no connection
  if (statusCode === 0) {
    return 'Problem sa vezom. Proverite internet konekciju i pokušajte ponovo.';
  }

  // Known backend error code — most specific, highest priority
  if (errorCode && ERROR_CODE_MESSAGES[errorCode]) {
    return ERROR_CODE_MESSAGES[errorCode];
  }

  // 5xx — never show raw server messages; use our generic strings
  if (statusCode >= 500) {
    return STATUS_MESSAGES[statusCode] ?? 'Greška na serveru. Pokušajte ponovo za trenutak.';
  }

  // 4xx — fall back to status-based message
  return STATUS_MESSAGES[statusCode] ?? fallback ?? 'Došlo je do neočekivane greške.';
}
