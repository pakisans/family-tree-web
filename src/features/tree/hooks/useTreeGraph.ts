/**
 * Fetches the family tree graph data and runs the dagre layout.
 * Supports both authenticated (/api/persons/{id}/graph) and
 * public (/api/public/families/{slug}/graph/{id}) modes.
 */

import { useQuery } from '@tanstack/react-query';
import { personsApi } from '@/lib/api/persons.api';
import { publicApi } from '@/lib/api/public.api';
import { buildLayout, buildPublicLayout } from '../utils/graphMapper';
import { queryKeys } from '@/lib/api/queryKeys';
import { DEFAULT_TREE_CONTROLS } from '@/types/tree.types';
import type { TreeControls } from '@/types/tree.types';
import type { Id } from '@/types/base.types';
import type { LayoutResult } from '../utils/graphMapper';

interface UseTreeGraphOptions {
  /** The person to use as the root of the graph */
  personId?: Id;
  controls?: TreeControls;
  enabled?: boolean;
  /** When set, uses the public API instead of the authenticated one */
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

      if (isPublicMode) {
        const graph = await publicApi.getGraph(publicSlug, personId!, params);
        return buildPublicLayout(graph);
      } else {
        const graph = await personsApi.getGraph(personId!, params);
        return buildLayout(graph);
      }
    },
    enabled: enabled && !!personId,
    staleTime: 2 * 60 * 1000,
  });
}
