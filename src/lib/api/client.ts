import axios, { type AxiosError, type InternalAxiosRequestConfig } from 'axios';
import { useAuthStore } from '@/stores/authStore';
import type { NormalizedError } from '@/types/api.types';
import type { SessionDto } from '@/types/auth.types';

const API_BASE = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:5000';

export const apiClient = axios.create({
  baseURL: API_BASE,
  headers: { 'Content-Type': 'application/json' },
  withCredentials: true,
});

apiClient.interceptors.request.use((config) => {
  const token = useAuthStore.getState().accessToken;
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

interface RetryConfig extends InternalAxiosRequestConfig {
  _retry?: boolean;
}

let isRefreshing = false;
let refreshSubscribers: Array<(token: string) => void> = [];

function subscribeTokenRefresh(cb: (token: string) => void) {
  refreshSubscribers.push(cb);
}

function onRefreshed(token: string) {
  refreshSubscribers.forEach((cb) => cb(token));
  refreshSubscribers = [];
}

apiClient.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const originalRequest = error.config as RetryConfig;

    if (error.response?.status !== 401 || originalRequest._retry) {
      return Promise.reject(normalizeError(error));
    }

    if (isRefreshing) {
      return new Promise<string>((resolve) => {
        subscribeTokenRefresh(resolve);
      }).then((token) => {
        originalRequest.headers.Authorization = `Bearer ${token}`;
        return apiClient(originalRequest);
      });
    }

    originalRequest._retry = true;
    isRefreshing = true;

    try {
      const { data } = await axios.post<SessionDto>(
        '/api/auth/refresh',
        {},
        { withCredentials: true }
      );

      useAuthStore.getState().setAccessToken(data.accessToken);
      onRefreshed(data.accessToken);

      originalRequest.headers.Authorization = `Bearer ${data.accessToken}`;
      return apiClient(originalRequest);
    } catch {
      useAuthStore.getState().clear();
      if (typeof window !== 'undefined') {
        window.location.href = '/app/login';
      }
      return Promise.reject(normalizeError(error));
    } finally {
      isRefreshing = false;
    }
  }
);

const ERROR_CODE_RE = /^[A-Z]+_\d{4}$/;

export function normalizeError(error: unknown): NormalizedError {
  if (axios.isAxiosError(error)) {
    const data = error.response?.data as {
      message?: string;
      code?: string;
      errorCode?: string;
      ErrorCode?: string;
      ErrorDescription?: string;
      errors?: Record<string, string[]>;
    } | undefined;

    const rawMessage = data?.message ?? data?.ErrorDescription ?? error.message ?? 'Došlo je do greške.';
    const errorCode =
      data?.code ??
      data?.errorCode ??
      data?.ErrorCode ??
      (rawMessage && ERROR_CODE_RE.test(rawMessage) ? rawMessage : undefined);

    return {
      message: rawMessage,
      statusCode: error.response?.status ?? 0,
      errorCode,
      fieldErrors: data?.errors,
    };
  }
  return { message: 'Neočekivana greška.', statusCode: 0 };
}
