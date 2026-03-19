'use client';

import { memo } from 'react';
import { Handle, Position } from '@xyflow/react';
import type { NodeProps, Node } from '@xyflow/react';
interface UnionNodeData {
  marriageYear?: string | number | null;
  [key: string]: unknown;
}

export const UnionNode = memo(function UnionNode({ data }: NodeProps<Node<UnionNodeData>>) {
  return (
    <div className="relative w-10 h-10 flex items-center justify-center">
      {/* Diamond shape via rotation */}
      <div className="w-6 h-6 bg-gold/80 border-2 border-gold rotate-45 rounded-sm shadow-sm" />

      {/* Marriage year label */}
      {data.marriageYear && (
        <span className="absolute -bottom-5 left-1/2 -translate-x-1/2 text-[10px] text-muted whitespace-nowrap">
          {data.marriageYear}
        </span>
      )}

      <Handle
        type="target"
        position={Position.Top}
        className="!w-1.5 !h-1.5 !bg-gold !border-gold-light !opacity-0"
      />
      <Handle
        type="source"
        position={Position.Bottom}
        className="!w-1.5 !h-1.5 !bg-gold !border-gold-light !opacity-0"
      />
      <Handle
        type="target"
        id="left"
        position={Position.Left}
        className="!w-1.5 !h-1.5 !bg-gold !border-gold-light !opacity-0"
      />
      <Handle
        type="target"
        id="right"
        position={Position.Right}
        className="!w-1.5 !h-1.5 !bg-gold !border-gold-light !opacity-0"
      />
    </div>
  );
});
