'use client';

import { memo } from 'react';
import { BaseEdge, EdgeLabelRenderer, getStraightPath, type EdgeProps } from '@xyflow/react';

/**
 * Custom React Flow edge for union (partnership) relationships.
 * Renders a gold horizontal line with a heart icon at the midpoint.
 */
export const UnionEdge = memo(function UnionEdge({
  id,
  sourceX,
  sourceY,
  targetX,
  targetY,
  style = {},
}: EdgeProps) {
  // Mid-Y for the label (average of source and target Y)
  const midY = (sourceY + targetY) / 2;

  const [edgePath, labelX] = getStraightPath({
    sourceX,
    sourceY: midY,
    targetX,
    targetY: midY,
  });

  return (
    <>
      <BaseEdge
        id={id}
        path={edgePath}
        style={{
          stroke: '#C8972B',
          strokeWidth: 2,
          opacity: 0.85,
          ...style,
        }}
      />
      <EdgeLabelRenderer>
        <div
          className="nodrag nopan pointer-events-none"
          style={{
            position: 'absolute',
            transform: `translate(-50%, -50%) translate(${labelX}px,${midY}px)`,
          }}
        >
          <div
            className="w-6 h-6 rounded-full flex items-center justify-center shadow-sm"
            style={{ background: 'white', border: '2px solid #C8972B' }}
          >
            {/* Heart icon */}
            <svg
              viewBox="0 0 24 24"
              className="w-3.5 h-3.5"
              fill="#C8972B"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path d="M12 21.593c-5.63-5.539-11-10.297-11-14.402 0-3.791 3.068-5.191 5.281-5.191 1.312 0 4.151.501 5.719 4.457 1.59-3.968 4.464-4.447 5.726-4.447 2.54 0 5.274 1.621 5.274 5.181 0 4.069-5.136 8.625-11 14.402z" />
            </svg>
          </div>
        </div>
      </EdgeLabelRenderer>
    </>
  );
});
