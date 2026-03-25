import axios from 'axios';
import type { FilterList } from '@/types/api.types';
import type { PersonSummaryDto } from '@/types/person.types';
import type { PersonTreeGraphDto, PersonTreeFilterRequest } from '@/types/tree.types';
import type { Id } from '@/types/base.types';

const API_BASE = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:5000';

const publicHttpClient = axios.create({
  baseURL: API_BASE,
  headers: { 'Content-Type': 'application/json' },
});

export const publicApi = {
  getMembers: async (
    slug: string,
    params?: { page?: number; perPage?: number; term?: string }
  ): Promise<FilterList<PersonSummaryDto>> => {
    const res = await publicHttpClient.get<FilterList<PersonSummaryDto>>(
      `/api/public/families/${slug}/members`,
      { params }
    );
    return res.data;
  },

  getFamilyGraph: async (slug: string): Promise<PersonTreeGraphDto> => {
    const res = await publicHttpClient.get<PersonTreeGraphDto>(
      `/api/public/families/${slug}/graph`
    );
    return res.data;
  },

  getGraph: async (
    slug: string,
    personId: Id,
    params?: PersonTreeFilterRequest
  ): Promise<PersonTreeGraphDto> => {
    const res = await publicHttpClient.get<PersonTreeGraphDto>(
      `/api/public/families/${slug}/graph/${personId}`,
      { params }
    );
    return res.data;
  },
};
