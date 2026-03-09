'use client';

import { motion } from 'framer-motion';
import { Trace, TraceNode } from '@/lib/types';
import { nodeColors, nodeIcons, formatDuration, formatCost } from '@/lib/utils';

interface TimelineViewProps {
  trace: Trace;
  onNodeSelect: (node: TraceNode) => void;
}

export default function TimelineView({ trace, onNodeSelect }: TimelineViewProps) {
  const maxDuration = Math.max(...trace.nodes.map(n => n.duration));

  return (
    <div className="p-6 space-y-3 overflow-y-auto h-full">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-semibold text-gray-400">EXECUTION TIMELINE</h3>
        <div className="text-xs text-gray-500">
          Total: {formatDuration(trace.totalDuration)} | Cost: {formatCost(trace.totalCost)}
        </div>
      </div>

      {trace.nodes.map((node, i) => {
        const widthPercent = Math.max((node.duration / maxDuration) * 100, 8);
        return (
          <motion.div
            key={node.id}
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: i * 0.05 }}
            onClick={() => onNodeSelect(node)}
            className="flex items-center gap-4 cursor-pointer group"
          >
            <div className="w-[160px] shrink-0 flex items-center gap-2">
              <span className="text-sm">{nodeIcons[node.type]}</span>
              <span className="text-xs text-gray-300 truncate group-hover:text-white transition">{node.label}</span>
            </div>

            <div className="flex-1 relative h-8">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${widthPercent}%` }}
                transition={{ duration: 0.6, delay: i * 0.08 }}
                className="absolute inset-y-0 rounded-md flex items-center px-3 gap-2"
                style={{ backgroundColor: `${nodeColors[node.type]}CC` }}
              >
                <span className="text-xs text-white font-medium whitespace-nowrap">{formatDuration(node.duration)}</span>
                {node.cost > 0 && <span className="text-xs text-white/70 whitespace-nowrap">{formatCost(node.cost)}</span>}
                {node.tokens ? <span className="text-xs text-white/70 whitespace-nowrap">{node.tokens.toLocaleString()} tok</span> : null}
              </motion.div>
            </div>
          </motion.div>
        );
      })}

      <div className="mt-6 flex flex-wrap gap-4 text-xs text-gray-500">
        {Object.entries(nodeColors).map(([type, color]) => (
          <div key={type} className="flex items-center gap-1.5">
            <div className="w-3 h-3 rounded" style={{ backgroundColor: color }} />
            <span className="capitalize">{type === 'llm' ? 'LLM Call' : type}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
