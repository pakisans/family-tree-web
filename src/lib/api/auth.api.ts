import axios from 'axios';
import { normalizeError } from './client';
import type {
  LoginRequestDto,
  RegisterRequestDto,
  AcceptInvitationRequestDto,
  SessionDto,
} from '@/types/auth.types';

const bffClient = axios.create({ withCredentials: true });

bffClient.interceptors.response.use(
  (response) => response,
  (error) => Promise.reject(normalizeError(error)),
);

export const authApi = {
  login: async (data: LoginRequestDto): Promise<SessionDto> => {
    const res = await bffClient.post<SessionDto>('/api/auth/login', data);
    return res.data;
  },

  register: async (data: RegisterRequestDto): Promise<SessionDto> => {
    const res = await bffClient.post<SessionDto>('/api/auth/register', data);
    return res.data;
  },

  refresh: async (): Promise<SessionDto> => {
    const res = await bffClient.post<SessionDto>('/api/auth/refresh');
    return res.data;
  },

  logout: async (): Promise<void> => {
    await bffClient.post('/api/auth/logout');
  },

  acceptInvitation: async (data: AcceptInvitationRequestDto): Promise<void> => {
    await bffClient.post('/api/auth/accept-invitation', data);
  },

  getSession: async (): Promise<SessionDto | null> => {
    try {
      const res = await bffClient.get<SessionDto>('/api/auth/session');
      return res.data;
    } catch {
      return null;
    }
  },
};
