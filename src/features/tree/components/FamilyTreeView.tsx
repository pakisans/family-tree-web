'use client';

import { useState, useCallback, useEffect } from 'react';
import {
  ReactFlow,
  MiniMap,
  Controls,
  Background,
  BackgroundVariant,
  useNodesState,
  useEdgesState,
  type NodeMouseHandler,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { useQuery } from '@tanstack/react-query';
import { useTreeGraph } from '../hooks/useTreeGraph';
import { PersonNode } from './PersonNode';
import { UnionNode } from './UnionNode';
import { UnionEdge } from './UnionEdge';
import { TreeControlsPanel } from './TreeControlsPanel';
import { Spinner } from '@/components/ui/Spinner';
import { DEFAULT_TREE_CONTROLS } from '@/types/tree.types';
import { personsApi } from '@/lib/api/persons.api';
import { publicApi } from '@/lib/api/public.api';
import { queryKeys } from '@/lib/api/queryKeys';
import type { TreeControls, PersonNodeData } from '@/types/tree.types';
import type { AppNode, AppEdge } from '../utils/graphMapper';

const NODE_TYPES = {
  person: PersonNode,
  union: UnionNode,
};

const EDGE_TYPES = {
  union: UnionEdge,
};

interface FamilyTreeViewProps {
  /** Family ID — used for authenticated member fetching */
  familyId?: number | string;
  /** Family slug — used for public member fetching and public graph API */
  familySlug?: string;
  rootPersonId?: number | string;
  /** When true, hides editing controls — used on public pages */
  isPublic?: boolean;
  /** Called when a person node is clicked */
  onPersonClick?: (personId: string) => void;
}

export function FamilyTreeView({
  familyId,
  familySlug,
  rootPersonId: rootPersonIdProp,
  isPublic = false,
  onPersonClick,
}: FamilyTreeViewProps) {
  const [controls, setControls] = useState<TreeControls>(DEFAULT_TREE_CONTROLS);
  const [nodes, setNodes, onNodesChange] = useNodesState<AppNode>([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState<AppEdge>([]);

  const numericFamilyId = familyId !== undefined ? Number(familyId) : 0;
  const numericRootFromProp = rootPersonIdProp !== undefined ? Number(rootPersonIdProp) : undefined;

  // Public mode: fetch members via publicApi
  const { data: publicMembersData } = useQuery({
    queryKey: ['public', 'members', familySlug],
    queryFn: () => publicApi.getMembers(familySlug!, { perPage: 100 }),
    enabled: isPublic && !!familySlug && !numericRootFromProp,
    staleTime: 5 * 60 * 1000,
  });

  // Authenticated mode: fetch members via personsApi
  const { data: authMembersData } = useQuery({
    queryKey: queryKeys.families.members(numericFamilyId),
    queryFn: () => personsApi.getByFamily(numericFamilyId, { perPage: 100 }),
    enabled: !isPublic && !!familyId && !numericRootFromProp,
    staleTime: 5 * 60 * 1000,
  });

  const members = (isPublic ? publicMembersData?.items : authMembersData?.items) ?? [];

  // Local root person state — uses prop if given, else first member
  const [rootPersonId, setRootPersonId] = useState<number | undefined>(numericRootFromProp);

  useEffect(() => {
    if (numericRootFromProp !== undefined) {
      setRootPersonId(numericRootFromProp);
    } else if (members.length > 0 && rootPersonId === undefined) {
      setRootPersonId(members[0].id);
    }
  }, [numericRootFromProp, members, rootPersonId]);

  const { data: layout, isLoading, isError } = useTreeGraph({
    personId: rootPersonId,
    controls,
    enabled: !!rootPersonId,
    publicSlug: isPublic ? familySlug : undefined,
  });

  useEffect(() => {
    if (layout) {
      setNodes(layout.nodes);
      setEdges(layout.edges);
    }
  }, [layout, setNodes, setEdges]);

  const handleNodeClick: NodeMouseHandler<AppNode> = useCallback(
    (_evt, node) => {
      if (node.type === 'person' && onPersonClick) {
        onPersonClick(String((node.data as PersonNodeData).id));
      }
    },
    [onPersonClick],
  );

  // Show spinner while waiting for initial root person resolution
  const isResolving = !rootPersonId && members.length === 0;

  if (isResolving || isLoading) {
    return (
      <div className="h-full flex items-center justify-center">
        <Spinner size="lg" />
      </div>
    );
  }

  if (!rootPersonId) {
    return (
      <div className="h-full flex items-center justify-center">
        <p className="text-muted text-sm">Porodica nema članova. Dodajte prvog člana da biste videli stablo.</p>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="h-full flex items-center justify-center">
        <p className="text-muted text-sm">Greška pri učitavanju stabla.</p>
      </div>
    );
  }

  return (
    <div className="relative h-full w-full">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        nodeTypes={NODE_TYPES}
        edgeTypes={EDGE_TYPES}
        onNodeClick={handleNodeClick}
        fitView
        fitViewOptions={{ padding: 0.2 }}
        minZoom={0.2}
        maxZoom={2}
        proOptions={{ hideAttribution: true }}
        colorMode="light"
      >
        <Background
          variant={BackgroundVariant.Dots}
          gap={20}
          size={1}
          color="#E5DDD4"
        />
        <Controls showInteractive={!isPublic} />
        <MiniMap
          nodeStrokeColor="#2D4739"
          nodeColor={() => '#2D4739'}
          maskColor="rgba(248, 244, 238, 0.7)"
          className="rounded-xl! border! border-border! shadow-md!"
        />
      </ReactFlow>

      <TreeControlsPanel
        controls={controls}
        onChange={setControls}
        members={!isPublic && members.length > 0 ? members : undefined}
        rootPersonId={rootPersonId}
        onRootPersonChange={!isPublic ? setRootPersonId : undefined}
      />
    </div>
  );
}
