// ─── Generic API response wrappers ────────────────────────────────────────────

/**
 * Re-export FilterList from base types so all API consumers import from one place.
 * Matches backend FilterList<T>.
 */
export type { FilterList } from './base.types';

export interface ApiError {
  statusCode: number;
  message: string;
  errors?: Record<string, string[]>;
}

// Used to normalize Axios error shapes into a predictable type
export interface NormalizedError {
  message: string;
  statusCode: number;
  /** Backend error code, e.g. AUTH_0001, BASE_0003 */
  errorCode?: string;
  fieldErrors?: Record<string, string[]>;
}
