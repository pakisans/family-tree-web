import { useQuery } from '@tanstack/react-query';
import { familiesApi } from '@/lib/api/families.api';
import { publicApi } from '@/lib/api/public.api';
import { buildLayout } from '../utils/graphMapper';
import { queryKeys } from '@/lib/api/queryKeys';
import type { Id } from '@/types/base.types';
import type { LayoutResult } from '../utils/graphMapper';

interface UseFamilyGraphOptions {
  familyId?: Id;
  publicSlug?: string;
  enabled?: boolean;
}

export function useFamilyGraph({
  familyId,
  publicSlug,
  enabled = true,
}: UseFamilyGraphOptions) {
  const isPublicMode = !!publicSlug;

  return useQuery<LayoutResult>({
    queryKey: isPublicMode
      ? ['public', 'family-graph', publicSlug]
      : queryKeys.families.graph(familyId ?? 0),
    queryFn: async () => {
      const graph = isPublicMode
        ? await publicApi.getFamilyGraph(publicSlug!)
        : await familiesApi.getGraph(familyId!);
      return buildLayout(graph);
    },
    enabled: enabled && (isPublicMode ? !!publicSlug : !!familyId),
    staleTime: 2 * 60 * 1000,
  });
}
