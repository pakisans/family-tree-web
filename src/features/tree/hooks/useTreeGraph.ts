import { useQuery } from '@tanstack/react-query';
import { personsApi } from '@/lib/api/persons.api';
import { publicApi } from '@/lib/api/public.api';
import { buildLayout } from '../utils/graphMapper';
import { queryKeys } from '@/lib/api/queryKeys';
import { DEFAULT_TREE_CONTROLS } from '@/types/tree.types';
import type { TreeControls } from '@/types/tree.types';
import type { Id } from '@/types/base.types';
import type { LayoutResult } from '../utils/graphMapper';

interface UseTreeGraphOptions {
  personId?: Id;
  controls?: TreeControls;
  enabled?: boolean;
  publicSlug?: string;
}

export function useTreeGraph({
  personId,
  controls = DEFAULT_TREE_CONTROLS,
  enabled = true,
  publicSlug,
}: UseTreeGraphOptions) {
  const isPublicMode = !!publicSlug;

  return useQuery<LayoutResult>({
    queryKey: isPublicMode
      ? ['public', 'graph', publicSlug, personId, controls]
      : queryKeys.persons.tree(personId ?? 0, controls),
    queryFn: async () => {
      const params = {
        up: controls.up,
        down: controls.down,
        includePartners: controls.includePartners,
        includeSiblings: controls.includeSiblings,
      };

      const graph = isPublicMode
        ? await publicApi.getGraph(publicSlug, personId!, params)
        : await personsApi.getGraph(personId!, params);

      return buildLayout(graph);
    },
    enabled: enabled && !!personId,
    staleTime: 2 * 60 * 1000,
  });
}
