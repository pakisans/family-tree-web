import dagre from '@dagrejs/dagre';
import type { Node, Edge } from '@xyflow/react';
import type {
  PersonTreeGraphDto,
  PersonNodeData,
  UnionNodeData,
} from '@/types/tree.types';

const PERSON_NODE_WIDTH = 180;
const PERSON_NODE_HEIGHT = 80;

export type PersonAppNode = Node<PersonNodeData, 'person'>;
export type UnionAppNode = Node<UnionNodeData, 'union'>;
export type AppNode = PersonAppNode | UnionAppNode;
export type AppEdge = Edge;

export interface LayoutResult {
  nodes: AppNode[];
  edges: AppEdge[];
}

export function buildLayout(graph: PersonTreeGraphDto): LayoutResult {
  const g = new dagre.graphlib.Graph();
  g.setDefaultEdgeLabel(() => ({}));
  g.setGraph({
    rankdir: 'TB',
    nodesep: 40,
    ranksep: 100,
    marginx: 20,
    marginy: 20,
  });

  for (const node of graph.nodes) {
    g.setNode(String(node.id), {
      width: PERSON_NODE_WIDTH,
      height: PERSON_NODE_HEIGHT,
    });
  }

  for (const edge of graph.edges) {
    if (edge.edgeType === 'parent-child') {
      g.setEdge(String(edge.sourceId), String(edge.targetId));
    }
  }

  dagre.layout(g);

  const nodes: AppNode[] = graph.nodes.map((n) => {
    const pos = g.node(String(n.id));
    return {
      id: String(n.id),
      type: 'person' as const,
      position: {
        x: pos?.x != null ? pos.x - PERSON_NODE_WIDTH / 2 : 0,
        y: pos?.y != null ? pos.y - PERSON_NODE_HEIGHT / 2 : n.level * 180,
      },
      data: n as PersonNodeData,
    };
  });

  const rightmostBySrc = new Map<string, number>();

  for (const e of graph.edges) {
    if (e.edgeType !== 'union') continue;
    const srcId = String(e.sourceId);
    const src = nodes.find((n) => n.id === srcId);
    const tgt = nodes.find((n) => n.id === String(e.targetId));
    if (!src || !tgt) continue;

    const anchorRight =
      rightmostBySrc.get(srcId) ?? src.position.x + PERSON_NODE_WIDTH;
    const newX = anchorRight + 60;

    tgt.position.y = src.position.y;
    tgt.position.x = newX;

    rightmostBySrc.set(srcId, newX + PERSON_NODE_WIDTH);
  }

  const nodeById = new Map(nodes.map((n) => [n.id, n]));

  const edges: AppEdge[] = graph.edges.map((e) => {
    if (e.edgeType === 'union') {
      const srcNode = nodeById.get(String(e.sourceId));
      const tgtNode = nodeById.get(String(e.targetId));
      const srcIsLeft =
        (srcNode?.position.x ?? 0) <= (tgtNode?.position.x ?? 0);
      return {
        id: e.id,
        source: String(e.sourceId),
        target: String(e.targetId),
        type: 'union',
        sourceHandle: srcIsLeft ? 'right' : 'left',
        targetHandle: srcIsLeft ? 'left' : 'right',
      };
    }
    return {
      id: e.id,
      source: String(e.sourceId),
      target: String(e.targetId),
      type: 'smoothstep',
      style: {
        stroke: '#2D4739',
        strokeWidth: 1.5,
        opacity: 0.7,
      },
    };
  });

  return { nodes, edges };
}
