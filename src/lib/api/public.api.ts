/**
 * Client-side API calls for public (unauthenticated) endpoints.
 * Uses a plain axios instance — no auth interceptors.
 */

import axios from 'axios';
import type { FilterList } from '@/types/api.types';
import type { PersonSummaryDto } from '@/types/person.types';
import type { PublicPersonTreeGraphDto, PersonTreeFilterRequest } from '@/types/tree.types';
import type { Id } from '@/types/base.types';

const API_BASE = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:5000';

const publicHttpClient = axios.create({
  baseURL: API_BASE,
  headers: { 'Content-Type': 'application/json' },
});

export const publicApi = {
  /** GET /api/public/families/{slug}/members */
  getMembers: async (
    slug: string,
    params?: { page?: number; perPage?: number; search?: string }
  ): Promise<FilterList<PersonSummaryDto>> => {
    const res = await publicHttpClient.get<FilterList<PersonSummaryDto>>(
      `/api/public/families/${slug}/members`,
      { params }
    );
    return res.data;
  },

  /** GET /api/public/families/{slug}/graph/{personId} */
  getGraph: async (
    slug: string,
    personId: Id,
    params?: PersonTreeFilterRequest
  ): Promise<PublicPersonTreeGraphDto> => {
    const res = await publicHttpClient.get<PublicPersonTreeGraphDto>(
      `/api/public/families/${slug}/graph/${personId}`,
      { params }
    );
    return res.data;
  },
};
