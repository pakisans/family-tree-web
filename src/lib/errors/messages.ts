import type { NormalizedError } from '@/types/api.types';

const ERROR_CODE_MESSAGES: Record<string, Record<string, string>> = {
  sr: {
    BASE_0001: 'Traženi podatak nije pronađen.',
    BASE_0002: 'Ovaj podatak već postoji.',
    BASE_0003: 'Zahtev nije ispravan. Proverite unos i pokušajte ponovo.',
    BASE_0004: 'Niste prijavljeni. Molimo prijavite se.',
    BASE_0005: 'Nemate dozvolu za ovu akciju.',
    BASE_0006: 'Potrebna je autentikacija.',
    BASE_0007: 'Nedostaju obavezni podaci.',
    BASE_0008: 'Greška na serveru. Pokušajte ponovo za trenutak.',
    AUTH_0001: 'Pogrešan email ili lozinka.',
    AUTH_0002: 'Korisnik sa ovim emailom već postoji.',
    AUTH_0003: 'Sesija je nevažeća. Prijavite se ponovo.',
    AUTH_0004: 'Sesija je istekla. Prijavite se ponovo.',
    AUTH_0005: 'Pozivnica je istekla ili više nije važeća.',
    AUTH_0006: 'Korisnik sa ovom email adresom ne postoji.',
    AUTH_0007: 'Greška pri konfiguraciji sistema. Kontaktirajte podršku.',
    AUTH_0008: 'Vaš nalog je deaktiviran. Kontaktirajte podršku.',
  },
  en: {
    BASE_0001: 'The requested item was not found.',
    BASE_0002: 'This item already exists.',
    BASE_0003: 'The request is invalid. Please check your input and try again.',
    BASE_0004: 'You are not signed in. Please log in.',
    BASE_0005: 'You do not have permission for this action.',
    BASE_0006: 'Authentication is required.',
    BASE_0007: 'Required data is missing.',
    BASE_0008: 'Server error. Please try again in a moment.',
    AUTH_0001: 'Invalid email or password.',
    AUTH_0002: 'An account with this email already exists.',
    AUTH_0003: 'Your session is invalid. Please sign in again.',
    AUTH_0004: 'Your session has expired. Please sign in again.',
    AUTH_0005: 'The invitation has expired or is no longer valid.',
    AUTH_0006: 'No account found with this email address.',
    AUTH_0007: 'System configuration error. Please contact support.',
    AUTH_0008: 'Your account has been deactivated. Please contact support.',
  },
};

const STATUS_MESSAGES: Record<string, Record<number, string>> = {
  sr: {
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
  },
  en: {
    400: 'The data you entered is not valid. Please check your input and try again.',
    401: 'Your session has expired. Please sign in again.',
    403: 'You do not have permission for this action.',
    404: 'The requested item was not found.',
    409: 'This item already exists.',
    422: 'The data is in an incorrect format.',
    429: 'Too many attempts. Please wait a moment and try again.',
    500: 'Server error. Please try again in a moment.',
    502: 'The service is currently unavailable. Please try again.',
    503: 'The service is temporarily unavailable. Please try in a minute.',
  },
};

export function getErrorMessage(
  error: unknown,
  locale = 'sr',
  fallback?: string,
): string {
  const lang = locale === 'en' ? 'en' : 'sr';
  const codes = ERROR_CODE_MESSAGES[lang];
  const statuses = STATUS_MESSAGES[lang];

  const e = error as Partial<NormalizedError> | null | undefined;

  if (!e || typeof e !== 'object') {
    return (
      fallback ??
      (lang === 'en'
        ? 'An unexpected error occurred.'
        : 'Došlo je do neočekivane greške.')
    );
  }

  const { statusCode = 0, errorCode } = e;

  if (statusCode === 0) {
    return lang === 'en'
      ? 'Connection problem. Please check your internet connection and try again.'
      : 'Problem sa vezom. Proverite internet konekciju i pokušajte ponovo.';
  }

  if (errorCode && codes[errorCode]) {
    return codes[errorCode];
  }

  if (statusCode >= 500) {
    return (
      statuses[statusCode] ??
      (lang === 'en'
        ? 'Server error. Please try again.'
        : 'Greška na serveru. Pokušajte ponovo za trenutak.')
    );
  }

  return (
    statuses[statusCode] ??
    fallback ??
    (lang === 'en'
      ? 'An unexpected error occurred.'
      : 'Došlo je do neočekivane greške.')
  );
}
