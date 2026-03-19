/**
 * Maps backend graph DTOs into React Flow nodes and edges.
 * Supports authenticated (/api/persons/{id}/graph) and
 * public (/api/public/families/{slug}/graph/{id}) formats.
 * Uses dagre for hierarchical layout.
 */

import dagre from '@dagrejs/dagre';
import type { Node, Edge } from '@xyflow/react';
import { Gender } from '@/types/base.types';
import type {
  PersonTreeGraphDto,
  PublicPersonTreeGraphDto,
  PersonNodeData,
  UnionNodeData,
} from '@/types/tree.types';

const PERSON_NODE_WIDTH = 180;
const PERSON_NODE_HEIGHT = 80;
const UNION_NODE_SIZE = 40;

export type PersonAppNode = Node<PersonNodeData, 'person'>;
export type UnionAppNode = Node<UnionNodeData, 'union'>;
export type AppNode = PersonAppNode | UnionAppNode;
export type AppEdge = Edge;

export interface LayoutResult {
  nodes: AppNode[];
  edges: AppEdge[];
}

// ─── Authenticated layout ─────────────────────────────────────────────────────

export function buildLayout(graph: PersonTreeGraphDto): LayoutResult {
  const g = new dagre.graphlib.Graph();
  g.setDefaultEdgeLabel(() => ({}));
  g.setGraph({ rankdir: 'TB', nodesep: 40, ranksep: 100, marginx: 20, marginy: 20 });

  for (const node of graph.nodes) {
    g.setNode(String(node.id), { width: PERSON_NODE_WIDTH, height: PERSON_NODE_HEIGHT });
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

  // Snap union partners to the same Y row so they appear side by side.
  // Track the rightmost filled X per anchor person so multiple partners
  // don't overlap (e.g. person with two marriages).
  const rightmostBySrc = new Map<string, number>();

  for (const e of graph.edges) {
    if (e.edgeType !== 'union') continue;
    const srcId = String(e.sourceId);
    const src = nodes.find((n) => n.id === srcId);
    const tgt = nodes.find((n) => n.id === String(e.targetId));
    if (!src || !tgt) continue;

    // Starting X for the next partner = source right edge + gap (or last placed partner's right edge + gap)
    const anchorRight = rightmostBySrc.get(srcId) ?? src.position.x + PERSON_NODE_WIDTH;
    const newX = anchorRight + 60;

    tgt.position.y = src.position.y;
    tgt.position.x = newX;

    // Advance rightmost for this anchor so the next partner won't overlap
    rightmostBySrc.set(srcId, newX + PERSON_NODE_WIDTH);
  }

  // Build edges — determine handles from actual post-snap positions so the
  // edge always exits the RIGHT side of the left person and enters the LEFT
  // side of the right person, regardless of source/target direction.
  const nodeById = new Map(nodes.map((n) => [n.id, n]));

  const edges: AppEdge[] = graph.edges.map((e) => {
    if (e.edgeType === 'union') {
      const srcNode = nodeById.get(String(e.sourceId));
      const tgtNode = nodeById.get(String(e.targetId));
      const srcIsLeft = (srcNode?.position.x ?? 0) <= (tgtNode?.position.x ?? 0);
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

// ─── Public layout ────────────────────────────────────────────────────────────

function parsePublicGender(g?: string): Gender {
  if (g === 'Male') return Gender.Male;
  if (g === 'Female') return Gender.Female;
  return Gender.Unknown;
}

function extractPersonNumericId(nodeId: string): number {
  if (nodeId.startsWith('person-')) return parseInt(nodeId.slice(7), 10);
  return parseInt(nodeId, 10);
}

export function buildPublicLayout(graph: PublicPersonTreeGraphDto): LayoutResult {
  const g = new dagre.graphlib.Graph();
  g.setDefaultEdgeLabel(() => ({}));
  g.setGraph({ rankdir: 'TB', nodesep: 40, ranksep: 100, marginx: 20, marginy: 20 });

  for (const node of graph.nodes) {
    if (node.type === 'person') {
      g.setNode(node.id, { width: PERSON_NODE_WIDTH, height: PERSON_NODE_HEIGHT });
    } else {
      g.setNode(node.id, { width: UNION_NODE_SIZE, height: UNION_NODE_SIZE });
    }
  }

  for (const edge of graph.edges) {
    if (edge.type === 'parent-child') {
      g.setEdge(edge.source, edge.target);
    }
  }

  dagre.layout(g);

  const nodes: AppNode[] = graph.nodes.map((n) => {
    const pos = g.node(n.id);

    if (n.type === 'person') {
      const personId = n.personId ?? extractPersonNumericId(n.id);
      return {
        id: n.id,
        type: 'person' as const,
        position: {
          x: pos?.x != null ? pos.x - PERSON_NODE_WIDTH / 2 : 0,
          y: pos?.y != null ? pos.y - PERSON_NODE_HEIGHT / 2 : n.level * 180,
        },
        data: {
          id: personId,
          nodeType: 'person',
          firstName: n.firstName ?? '',
          lastName: n.lastName ?? null,
          birthDate: n.birthDate ?? null,
          deathDate: n.deathDate ?? null,
          gender: parsePublicGender(n.gender),
          familyId: 0,
          isRoot: false,
          isPublic: true,
          birthPlace: null,
          level: n.level,
        } as PersonNodeData,
      };
    } else {
      return {
        id: n.id,
        type: 'union' as const,
        position: {
          x: pos?.x != null ? pos.x - UNION_NODE_SIZE / 2 : 0,
          y: pos?.y != null ? pos.y - UNION_NODE_SIZE / 2 : 0,
        },
        data: { unionType: n.unionType } as UnionNodeData,
      };
    }
  });

  const edges: AppEdge[] = graph.edges.map((e) => {
    if (e.type === 'union') {
      return {
        id: e.id,
        source: e.source,
        target: e.target,
        type: 'union',
      };
    }
    return {
      id: e.id,
      source: e.source,
      target: e.target,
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
