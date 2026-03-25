'use client';

import { useState, useCallback, useEffect, useRef } from 'react';
import {
  ReactFlow,
  MiniMap,
  Controls,
  Background,
  useNodesState,
  useEdgesState,
  useReactFlow,
  type NodeMouseHandler,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { toPng } from 'html-to-image';
import { useQuery } from '@tanstack/react-query';
import { useFamilyGraph } from '../hooks/useFamilyGraph';
import { useTreeGraph } from '../hooks/useTreeGraph';
import { PersonNode } from './PersonNode';
import { UnionNode } from './UnionNode';
import { UnionEdge } from './UnionEdge';
import { TreeControlsPanel } from './TreeControlsPanel';
import { TreeStylePanel, patternToVariant } from './TreeStylePanel';
import { Spinner } from '@/components/ui/Spinner';
import { DEFAULT_TREE_CONTROLS, DEFAULT_TREE_STYLE, TREE_THEMES } from '@/types/tree.types';
import { personsApi } from '@/lib/api/persons.api';
import { queryKeys } from '@/lib/api/queryKeys';
import type { TreeControls, TreeStyle, PersonNodeData } from '@/types/tree.types';
import type { AppNode, AppEdge } from '../utils/graphMapper';

const NODE_TYPES = {
  person: PersonNode,
  union: UnionNode,
};

const EDGE_TYPES = {
  union: UnionEdge,
};

interface FamilyTreeViewProps {
  familyId?: number | string;
  familySlug?: string;
  isPublic?: boolean;
  onPersonClick?: (personId: string) => void;
}

function FitViewRegistrar({ onRegister }: { onRegister: (fn: () => void) => void }) {
  const { fitView } = useReactFlow();
  const stableFitView = useCallback(() => fitView({ padding: 0.2, duration: 0 }), [fitView]);
  useEffect(() => { onRegister(stableFitView); }, [stableFitView, onRegister]);
  return null;
}

export function FamilyTreeView({
  familyId,
  familySlug,
  isPublic = false,
  onPersonClick,
}: FamilyTreeViewProps) {
  const [controls, setControls] = useState<TreeControls>(DEFAULT_TREE_CONTROLS);
  const [treeStyle, setTreeStyle] = useState<TreeStyle>(DEFAULT_TREE_STYLE);
  const [nodes, setNodes, onNodesChange] = useNodesState<AppNode>([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState<AppEdge>([]);
  const flowWrapperRef = useRef<HTMLDivElement>(null);
  const fitViewFnRef = useRef<(() => void) | null>(null);
  const registerFitView = useCallback((fn: () => void) => { fitViewFnRef.current = fn; }, []);

  const [isFullTree, setIsFullTree] = useState(isPublic);

  const numericFamilyId = familyId !== undefined ? Number(familyId) : 0;

  const { data: membersData } = useQuery({
    queryKey: queryKeys.families.members(numericFamilyId),
    queryFn: () => personsApi.getByFamily(numericFamilyId, { perPage: 200 }),
    enabled: !isPublic && !!familyId,
    staleTime: 5 * 60 * 1000,
  });

  const members = membersData?.items ?? [];

  const [rootPersonId, setRootPersonId] = useState<number | undefined>(undefined);

  useEffect(() => {
    if (rootPersonId === undefined && members.length > 0) {
      setRootPersonId(members[0].id);
    }
  }, [members, rootPersonId]);

  const fullGraph = useFamilyGraph({
    familyId: !isPublic ? numericFamilyId : undefined,
    publicSlug: isPublic ? familySlug : undefined,
    enabled: isFullTree,
  });

  const personGraph = useTreeGraph({
    personId: rootPersonId,
    controls,
    enabled: !isFullTree && !!rootPersonId,
  });

  const { data: layout, isLoading, isError } = isFullTree ? fullGraph : personGraph;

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

  const activeTheme = TREE_THEMES.find((t) => t.id === treeStyle.themeId) ?? TREE_THEMES[0];
  const bgVariant = patternToVariant(treeStyle.pattern);

  async function captureFlowPng(): Promise<string> {
    const el = flowWrapperRef.current?.querySelector<HTMLElement>('.react-flow');
    if (!el) throw new Error('Flow element not found');
    fitViewFnRef.current?.();
    await new Promise((r) => setTimeout(r, 300));
    return toPng(el, {
      pixelRatio: 2,
      backgroundColor: activeTheme.bg,
      filter: (node) =>
        !(node instanceof Element && node.classList.contains('react-flow__panel')),
    });
  }

  async function handleExportPng() {
    const dataUrl = await captureFlowPng();
    const a = document.createElement('a');
    a.download = 'rodoslov-stablo.png';
    a.href = dataUrl;
    a.click();
  }

  async function handleExportPdf() {
    const dataUrl = await captureFlowPng();
    const win = window.open('', '_blank');
    if (!win) return;
    win.document.write(`<!DOCTYPE html>
<html>
<head>
  <title>Rodoslov — Porodično stablo</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { background: ${activeTheme.bg}; display: flex; justify-content: center; align-items: flex-start; }
    img { max-width: 100%; height: auto; display: block; }
    @media print { body { margin: 0; } img { width: 100%; page-break-inside: avoid; } }
  </style>
</head>
<body><img src="${dataUrl}" /></body>
</html>`);
    win.document.close();
    setTimeout(() => { win.focus(); win.print(); }, 600);
  }

  const isPending = isLoading || (!isFullTree && !rootPersonId && !isPublic && members.length === 0);

  if (isPending) {
    return (
      <div className="h-full flex items-center justify-center">
        <Spinner size="lg" />
      </div>
    );
  }

  if (!isFullTree && !rootPersonId) {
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
    <div ref={flowWrapperRef} className="relative h-full w-full" style={{ background: activeTheme.bg }}>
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
        {bgVariant !== null && (
          <Background
            variant={bgVariant}
            gap={20}
            size={1}
            color={activeTheme.patternColor}
          />
        )}
        <Controls showInteractive={!isPublic} />
        <MiniMap
          nodeStrokeColor="#2D4739"
          nodeColor={() => '#2D4739'}
          maskColor="rgba(248, 244, 238, 0.7)"
          className="rounded-xl! border! border-border! shadow-md!"
        />
        <FitViewRegistrar onRegister={registerFitView} />
      </ReactFlow>

      {!isPublic && (
        <TreeStylePanel
          style={treeStyle}
          onChange={setTreeStyle}
          onExportPng={handleExportPng}
          onExportPdf={handleExportPdf}
        />
      )}

      {!isPublic && (
        <TreeControlsPanel
          controls={controls}
          onChange={setControls}
          members={members.length > 0 ? members : undefined}
          rootPersonId={rootPersonId}
          onRootPersonChange={setRootPersonId}
          isFullTree={isFullTree}
          onToggleFullTree={() => setIsFullTree((v) => !v)}
        />
      )}
    </div>
  );
}
