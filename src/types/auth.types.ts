import type { Id } from './base.types';

export type GlobalRole = 'SuperAdmin' | 'User';

export interface UserDto {
  userId: Id;
  email: string;
  firstName?: string;
  lastName?: string;
  roles: GlobalRole[];
}

export interface BackendAuthResponseDto {
  accessToken: string;
  refreshToken: string;
  expiresAt: string;
  userId: Id;
  email: string;
  firstName?: string;
  lastName?: string;
  roles: GlobalRole[];
}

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
}

export interface SessionDto {
  accessToken: string;
  user: UserDto;
}

export interface AuthState {
  accessToken: string | null;
  user: UserDto | null;
  isInitialized: boolean;
}
