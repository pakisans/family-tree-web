import type { Id } from './base.types';
import { Gender, RelationshipType } from './base.types';

// Re-export for convenience
export { Gender, RelationshipType };

// ─── Backend graph DTOs (new API) ─────────────────────────────────────────────

/**
 * A person node returned by GET /api/persons/{id}/graph
 */
export interface GraphNode {
  id: Id;
  nodeType: 'person';
  firstName: string;
  lastName: string | null;
  birthDate: string | null;
  deathDate: string | null;
  gender: Gender; // 0=Unknown, 1=Male, 2=Female
  familyId: Id;
  isRoot: boolean;
  isPublic: boolean;
  birthPlace?: string | null;
  /** negative=ancestors, 0=root, positive=descendants */
  level: number;
}

/**
 * A directed edge returned by GET /api/persons/{id}/graph
 */
export interface GraphEdge {
  id: string;
  sourceId: Id;
  targetId: Id;
  edgeType: 'parent-child' | 'union';
}

/**
 * Full graph response from GET /api/persons/{id}/graph
 */
export interface PersonTreeGraphDto {
  rootPersonId: Id;
  upDepth: number;
  downDepth: number;
  includePartners: boolean;
  includeSiblings: boolean;
  nodes: GraphNode[];
  edges: GraphEdge[];
}

// Legacy alias — graphMapper still uses PersonNodeData
export type PersonTreeNodeDto = GraphNode;
export type PersonTreeEdgeDto = GraphEdge;

// ─── Tree query params ────────────────────────────────────────────────────────

export interface PersonTreeFilterRequest {
  up?: number;
  down?: number;
  includePartners?: boolean;
  includeSiblings?: boolean;
}

// ─── Tree UI controls state ───────────────────────────────────────────────────

export interface TreeControls {
  up: number;
  down: number;
  includePartners: boolean;
  includeSiblings: boolean;
}

export const DEFAULT_TREE_CONTROLS: TreeControls = {
  up: 3,
  down: 3,
  includePartners: true,
  includeSiblings: false,
};

// ─── Public graph DTOs (GET /api/public/families/{slug}/graph/{personId}) ─────

export interface PublicGraphNode {
  id: string;           // "person-{id}" or "union-{id}"
  type: 'person' | 'union';
  level: number;
  // person fields
  personId?: number;
  firstName?: string;
  middleName?: string;
  lastName?: string;
  birthDate?: string;
  deathDate?: string;
  gender?: string;      // "Male" | "Female" | "Other"
  // union fields
  unionId?: number;
  unionType?: string;   // "Marriage" | "Partnership" | "Other"
}

export interface PublicGraphEdge {
  id: string;
  source: string;       // node id string
  target: string;
  type: 'parent-child' | 'union';
  relationshipType?: number;
}

export interface PublicPersonTreeGraphDto {
  nodes: PublicGraphNode[];
  edges: PublicGraphEdge[];
}

// ─── React Flow node data shapes ──────────────────────────────────────────────

/** Data payload for a person node in the React Flow graph. */
export type PersonNodeData = GraphNode & Record<string, unknown>;

/** Data payload for a union node in the React Flow graph. */
export interface UnionNodeData {
  unionType?: string;
  [key: string]: unknown;
}
