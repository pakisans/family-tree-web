'use client';

import { memo } from 'react';
import { Handle, Position } from '@xyflow/react';
import type { NodeProps, Node } from '@xyflow/react';
import { Gender } from '@/types/tree.types';
import type { PersonNodeData } from '@/types/tree.types';

function formatYear(date: string | null | undefined): string | null {
  if (!date) return null;
  return date.slice(0, 4);
}

// Gender is now a numeric enum: 0=Unknown, 1=Male, 2=Female
const GENDER_COLORS: Record<number, string> = {
  [Gender.Male]: 'bg-blue-50 border-blue-200 hover:border-blue-400',
  [Gender.Female]: 'bg-rose-50 border-rose-200 hover:border-rose-400',
  [Gender.Unknown]: 'bg-background border-border hover:border-primary/30',
};

const GENDER_ACCENT: Record<number, string> = {
  [Gender.Male]: 'bg-blue-400',
  [Gender.Female]: 'bg-rose-400',
  [Gender.Unknown]: 'bg-muted',
};

export const PersonNode = memo(function PersonNode({
  data,
  selected,
}: NodeProps<Node<PersonNodeData>>) {
  const birthYear = formatYear(data.birthDate);
  const deathYear = formatYear(data.deathDate);
  const years = birthYear
    ? deathYear
      ? `${birthYear} – ${deathYear}`
      : `* ${birthYear}`
    : null;

  const colorClass = GENDER_COLORS[data.gender] ?? GENDER_COLORS[Gender.Unknown];
  const accentClass = GENDER_ACCENT[data.gender] ?? GENDER_ACCENT[Gender.Unknown];

  return (
    <div
      className={`relative w-[180px] rounded-xl border-2 shadow-sm transition-all duration-150 overflow-hidden cursor-pointer ${colorClass} ${selected ? 'ring-2 ring-primary ring-offset-1 shadow-md' : ''}`}
    >
      {/* Top accent bar */}
      <div className={`h-1 w-full ${accentClass}`} />

      <div className="px-3 py-2.5">
        {/* Name */}
        <p className="font-semibold text-foreground text-sm leading-tight truncate">
          {data.firstName} {data.lastName}
        </p>

        {/* Years */}
        {years && (
          <p className="text-xs text-muted mt-0.5">{years}</p>
        )}

        {/* Birth place */}
        {data.birthPlace && (
          <p className="text-[11px] text-muted truncate mt-0.5">{data.birthPlace}</p>
        )}
      </div>

      {/* Handles — top/bottom for parent-child, left/right for union */}
      <Handle
        type="target"
        position={Position.Top}
        className="!w-2 !h-2 !bg-primary/40 !border-primary/60"
      />
      <Handle
        type="source"
        position={Position.Bottom}
        className="!w-2 !h-2 !bg-primary/40 !border-primary/60"
      />
      {/* Union handles — both sides accept both source and target connections
          so the edge direction can come from either side */}
      <Handle
        id="right"
        type="source"
        position={Position.Right}
        className="w-2! h-2! bg-gold! border-gold! opacity-0!"
      />
      <Handle
        id="right"
        type="target"
        position={Position.Right}
        className="w-2! h-2! bg-gold! border-gold! opacity-0!"
      />
      <Handle
        id="left"
        type="source"
        position={Position.Left}
        className="w-2! h-2! bg-gold! border-gold! opacity-0!"
      />
      <Handle
        id="left"
        type="target"
        position={Position.Left}
        className="w-2! h-2! bg-gold! border-gold! opacity-0!"
      />
    </div>
  );
});
