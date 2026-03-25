import type { Id } from './base.types';
import { Gender } from './base.types';

export { Gender };

export interface GraphNode {
  id: Id;
  nodeType: 'person';
  firstName: string;
  lastName: string | null;
  birthDate: string | null;
  deathDate: string | null;
  gender: Gender;
  familyId: Id | null;
  isRoot: boolean;
  isPublic: boolean;
  level: number;
}

export interface GraphEdge {
  id: string;
  sourceId: Id;
  targetId: Id;
  edgeType: 'parent-child' | 'union';
}

export interface PersonTreeGraphDto {
  rootPersonId: Id;
  upDepth: number;
  downDepth: number;
  includePartners: boolean;
  includeSiblings: boolean;
  nodes: GraphNode[];
  edges: GraphEdge[];
}

export type PersonTreeNodeDto = GraphNode;
export type PersonTreeEdgeDto = GraphEdge;

export interface PersonTreeFilterRequest {
  up?: number;
  down?: number;
  includePartners?: boolean;
  includeSiblings?: boolean;
}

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

export type TreeBgPattern = 'dots' | 'lines' | 'cross' | 'none';

export interface TreeStyle {
  themeId: string;
  pattern: TreeBgPattern;
}

export interface TreeTheme {
  id: string;
  name: string;
  bg: string;
  patternColor: string;
}

export const TREE_THEMES: TreeTheme[] = [
  { id: 'cream', name: 'Krema', bg: '#F8F4EE', patternColor: '#E5DDD4' },
  { id: 'white', name: 'Bela', bg: '#FFFFFF', patternColor: '#E0E0E0' },
  {
    id: 'parchment',
    name: 'Pergament',
    bg: '#EDE3C5',
    patternColor: '#D4BF95',
  },
  { id: 'forest', name: 'Šuma', bg: '#1A2E28', patternColor: '#2D4739' },
  { id: 'night', name: 'Noć', bg: '#1C1C1C', patternColor: '#2E2E2E' },
  { id: 'slate', name: 'Škriljevac', bg: '#1E293B', patternColor: '#334155' },
];

export const DEFAULT_TREE_STYLE: TreeStyle = {
  themeId: 'cream',
  pattern: 'dots',
};

export type PersonNodeData = GraphNode & Record<string, unknown>;

export interface UnionNodeData {
  [key: string]: unknown;
}
