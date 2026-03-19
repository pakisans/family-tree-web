/**
 * Axios client for authenticated, client-side API calls.
 *
 * Strategy:
 * - Reads access token from Zustand auth store
 * - Injects Bearer token on every request
 * - On 401: calls /api/auth/refresh (our BFF handler), retries once
 * - On final failure: clears auth state and redirects to /app/login
 */

import axios, { type AxiosError, type InternalAxiosRequestConfig } from 'axios';
import type { NormalizedError } from '@/types/api.types';
import type { SessionDto } from '@/types/auth.types';

const API_BASE = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:5000';

export const apiClient = axios.create({
  baseURL: API_BASE,
  headers: { 'Content-Type': 'application/json' },
  withCredentials: true, // send cookies (refresh token httpOnly cookie)
});

// ── Request interceptor: attach access token ─────────────────────────────────

apiClient.interceptors.request.use((config) => {
  // Import lazily to avoid module initialization issues
  const { getState } = require('@/stores/authStore').useAuthStore;
  const token = getState().accessToken;
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// ── Response interceptor: 401 → refresh → retry ──────────────────────────────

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
      // Queue this request until refresh completes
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
      // Call our BFF refresh route (reads httpOnly cookie, returns new access token)
      const { data } = await axios.post<SessionDto>(
        '/api/auth/refresh',
        {},
        { withCredentials: true }
      );

      const { getState } = require('@/stores/authStore').useAuthStore;
      getState().setAccessToken(data.accessToken);
      onRefreshed(data.accessToken);

      originalRequest.headers.Authorization = `Bearer ${data.accessToken}`;
      return apiClient(originalRequest);
    } catch {
      // Refresh failed — log the user out
      const { getState } = require('@/stores/authStore').useAuthStore;
      getState().clear();
      if (typeof window !== 'undefined') {
        window.location.href = '/app/login';
      }
      return Promise.reject(normalizeError(error));
    } finally {
      isRefreshing = false;
    }
  }
);

// ── Error normalizer ─────────────────────────────────────────────────────────

// Matches backend error code format: BASE_0001, AUTH_0003, etc.
const ERROR_CODE_RE = /^[A-Z]+_\d{4}$/;

export function normalizeError(error: unknown): NormalizedError {
  if (axios.isAxiosError(error)) {
    const data = error.response?.data as {
      message?: string;
      code?: string;
      errorCode?: string;
      errors?: Record<string, string[]>;
    } | undefined;

    // Extract error code: explicit field takes precedence, then check if message IS the code
    const rawMessage = data?.message ?? error.message ?? 'Došlo je do greške.';
    const errorCode =
      data?.code ??
      data?.errorCode ??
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
