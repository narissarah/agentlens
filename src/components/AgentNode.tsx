'use client';

import { memo } from 'react';
import { Handle, Position } from '@xyflow/react';
import { motion } from 'framer-motion';
import { TraceNode } from '@/lib/types';
import { nodeColors, statusColors, nodeIcons, formatDuration, formatCost } from '@/lib/utils';

type AgentNodeData = TraceNode & { animated?: boolean };

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function AgentNode({ data }: { data: any }) {
  const node = data as AgentNodeData;
  const borderColor = node.animated && node.status === 'running' ? statusColors.running : nodeColors[node.type];
  const glowColor = node.status === 'running' ? `${statusColors.running}40` : 'transparent';

  return (
    <motion.div
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{
        scale: 1,
        opacity: 1,
        boxShadow: node.status === 'running' ? `0 0 20px ${glowColor}` : '0 4px 12px rgba(0,0,0,0.3)',
      }}
      transition={{ duration: 0.3 }}
      className="rounded-xl px-4 py-3 min-w-[180px]"
      style={{
        background: 'rgba(15, 23, 42, 0.9)',
        backdropFilter: 'blur(12px)',
        border: `2px solid ${borderColor}`,
      }}
    >
      <Handle type="target" position={Position.Top} className="!bg-gray-500 !w-2 !h-2" />

      <div className="flex items-center gap-2 mb-1">
        <span className="text-lg">{nodeIcons[node.type]}</span>
        <span className="text-sm font-semibold text-white truncate">{node.label}</span>
      </div>

      <div className="flex items-center gap-3 text-xs text-gray-400">
        <span
          className="inline-block w-2 h-2 rounded-full"
          style={{ backgroundColor: statusColors[node.status] }}
        />
        <span>{formatDuration(node.duration)}</span>
        {node.cost > 0 && <span className="text-purple-400">{formatCost(node.cost)}</span>}
        {node.tokens ? <span className="text-blue-400">{node.tokens.toLocaleString()} tok</span> : null}
      </div>

      <Handle type="source" position={Position.Bottom} className="!bg-gray-500 !w-2 !h-2" />
    </motion.div>
  );
}

export default memo(AgentNode);
