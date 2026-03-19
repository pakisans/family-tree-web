/**
 * Auth API module.
 *
 * All auth calls go through our BFF route handlers (/api/auth/*)
 * NOT directly to the backend. The BFF handles httpOnly cookie management.
 */

import axios from 'axios';
import type {
  LoginRequestDto,
  RegisterRequestDto,
  AcceptInvitationRequestDto,
  SessionDto,
} from '@/types/auth.types';

// Use plain axios (not apiClient) for auth — we don't want to trigger
// the 401 refresh interceptor on auth calls themselves.
const bffClient = axios.create({ withCredentials: true });

export const authApi = {
  /** POST /api/auth/login */
  login: async (data: LoginRequestDto): Promise<SessionDto> => {
    const res = await bffClient.post<SessionDto>('/api/auth/login', data);
    return res.data;
  },

  /** POST /api/auth/register */
  register: async (data: RegisterRequestDto): Promise<SessionDto> => {
    const res = await bffClient.post<SessionDto>('/api/auth/register', data);
    return res.data;
  },

  /** POST /api/auth/refresh */
  refresh: async (): Promise<SessionDto> => {
    const res = await bffClient.post<SessionDto>('/api/auth/refresh');
    return res.data;
  },

  /** POST /api/auth/logout */
  logout: async (): Promise<void> => {
    await bffClient.post('/api/auth/logout');
  },

  /** POST /api/auth/accept-invitation */
  acceptInvitation: async (data: AcceptInvitationRequestDto): Promise<SessionDto> => {
    const res = await bffClient.post<SessionDto>('/api/auth/accept-invitation', data);
    return res.data;
  },

  /**
   * GET /api/auth/session — called on app boot.
   * Returns null if not authenticated.
   */
  getSession: async (): Promise<SessionDto | null> => {
    try {
      const res = await bffClient.get<SessionDto>('/api/auth/session');
      return res.data;
    } catch {
      return null;
    }
  },
};
