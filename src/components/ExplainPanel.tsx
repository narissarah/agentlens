'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { TraceNode } from '@/lib/types';
import { nodeColors, nodeIcons, statusColors, formatDuration, formatCost } from '@/lib/utils';

interface ExplainPanelProps {
  node: TraceNode | null;
  onClose: () => void;
}

export default function ExplainPanel({ node, onClose }: ExplainPanelProps) {
  return (
    <AnimatePresence>
      {node && (
        <motion.div
          initial={{ x: 400, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: 400, opacity: 0 }}
          transition={{ type: 'spring', damping: 25 }}
          className="fixed right-0 top-0 h-full w-[400px] overflow-y-auto z-50"
          style={{
            background: 'rgba(15, 23, 42, 0.95)',
            backdropFilter: 'blur(20px)',
            borderLeft: `2px solid ${nodeColors[node.type]}`,
          }}
        >
          <div className="p-6">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <span className="text-2xl">{nodeIcons[node.type]}</span>
                <h2 className="text-lg font-bold text-white">{node.label}</h2>
              </div>
              <button onClick={onClose} className="text-gray-400 hover:text-white text-xl">✕</button>
            </div>

            <div
              className="inline-block px-3 py-1 rounded-full text-xs font-medium mb-4"
              style={{ backgroundColor: `${statusColors[node.status]}20`, color: statusColors[node.status] }}
            >
              {node.status.toUpperCase()}
            </div>

            <div className="mb-6">
              <h3 className="text-sm font-semibold text-gray-400 mb-2">EXPLANATION</h3>
              <p className="text-gray-200 text-sm leading-relaxed">{node.description}</p>
            </div>

            <div className="grid grid-cols-3 gap-3 mb-6">
              <div className="rounded-lg p-3" style={{ background: 'rgba(255,255,255,0.05)' }}>
                <div className="text-xs text-gray-400">Duration</div>
                <div className="text-sm font-bold text-white">{formatDuration(node.duration)}</div>
              </div>
              <div className="rounded-lg p-3" style={{ background: 'rgba(255,255,255,0.05)' }}>
                <div className="text-xs text-gray-400">Cost</div>
                <div className="text-sm font-bold text-purple-400">{formatCost(node.cost)}</div>
              </div>
              <div className="rounded-lg p-3" style={{ background: 'rgba(255,255,255,0.05)' }}>
                <div className="text-xs text-gray-400">Tokens</div>
                <div className="text-sm font-bold text-blue-400">{node.tokens?.toLocaleString() || '—'}</div>
              </div>
            </div>

            {node.input && (
              <div className="mb-4">
                <h3 className="text-sm font-semibold text-gray-400 mb-2">INPUT</h3>
                <pre className="text-xs text-green-400 p-3 rounded-lg overflow-x-auto" style={{ background: 'rgba(0,0,0,0.4)' }}>
                  {JSON.stringify(JSON.parse(node.input), null, 2)}
                </pre>
              </div>
            )}

            {node.output && (
              <div className="mb-4">
                <h3 className="text-sm font-semibold text-gray-400 mb-2">OUTPUT</h3>
                <pre className="text-xs text-blue-400 p-3 rounded-lg overflow-x-auto" style={{ background: 'rgba(0,0,0,0.4)' }}>
                  {JSON.stringify(JSON.parse(node.output), null, 2)}
                </pre>
              </div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
