import type { Id } from './base.types';

// ─── User ─────────────────────────────────────────────────────────────────────

export type GlobalRole = 'SuperAdmin' | 'User';

/**
 * The authenticated user shape stored in Zustand and returned by the BFF.
 * Maps to backend AuthResponseDto (userId, email, roles).
 * firstName/lastName are NOT part of auth — fetch the full profile separately.
 */
export interface UserDto {
  userId: Id;
  email: string;
  roles: GlobalRole[];
  firstName: string;
  lastName: string;
}

// ─── Backend DTOs ─────────────────────────────────────────────────────────────

/**
 * What the .NET backend returns on login / register / refresh.
 * The BFF reads refreshToken, stores it in httpOnly cookie, and strips it
 * before forwarding to the browser.
 */
export interface BackendAuthResponseDto {
  accessToken: string;
  refreshToken: string;
  userId: Id;
  email: string;
  roles: GlobalRole[];
}

// ─── Request DTOs ─────────────────────────────────────────────────────────────

export interface LoginRequestDto {
  email: string;
  password: string;
}

export interface RegisterRequestDto {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
}

export interface AcceptInvitationRequestDto {
  token: string;
  /** Required if the user is registering for the first time via invitation. */
  password?: string;
}

// ─── BFF session shape ────────────────────────────────────────────────────────

/**
 * What the BFF returns to the browser after a successful auth call.
 * refreshToken is stripped — it lives only in the httpOnly cookie.
 */
export interface SessionDto {
  accessToken: string;
  user: UserDto;
}

// ─── Auth Store State ─────────────────────────────────────────────────────────

export interface AuthState {
  accessToken: string | null;
  user: UserDto | null;
  isInitialized: boolean;
}
