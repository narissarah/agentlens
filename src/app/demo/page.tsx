'use client';

import { useState } from 'react';
import dynamic from 'next/dynamic';
import TimelineView from '@/components/TimelineView';
import ExplainPanel from '@/components/ExplainPanel';
import { demoTraces } from '@/lib/demo-data';
import { TraceNode } from '@/lib/types';
import { formatDuration, formatCost } from '@/lib/utils';

const DAGView = dynamic(() => import('@/components/DAGView'), { ssr: false });

type ViewMode = 'dag' | 'timeline';

export default function DemoPage() {
  const [traceIndex, setTraceIndex] = useState(0);
  const [viewMode, setViewMode] = useState<ViewMode>('dag');
  const [selectedNode, setSelectedNode] = useState<TraceNode | null>(null);

  const trace = demoTraces[traceIndex];

  return (
    <div className="h-screen flex flex-col" style={{ background: '#0F172A' }}>
      {/* Header */}
      <div className="shrink-0 px-6 py-3 flex items-center justify-between" style={{ borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
        <div className="flex items-center gap-4">
          <a href="/" className="text-lg font-bold text-white">
            Agent<span className="text-blue-500">Lens</span>
          </a>
          <div className="h-5 w-px bg-gray-700" />
          <div className="flex gap-2">
            {demoTraces.map((t, i) => (
              <button
                key={t.id}
                onClick={() => { setTraceIndex(i); setSelectedNode(null); }}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition ${
                  i === traceIndex
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                }`}
              >
                {t.name}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-6">
          <div className="flex gap-1 p-1 rounded-lg" style={{ background: 'rgba(255,255,255,0.05)' }}>
            {(['dag', 'timeline'] as ViewMode[]).map(mode => (
              <button
                key={mode}
                onClick={() => setViewMode(mode)}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition ${
                  viewMode === mode ? 'bg-white/10 text-white' : 'text-gray-400 hover:text-white'
                }`}
              >
                {mode === 'dag' ? '🔀 DAG' : '📊 Timeline'}
              </button>
            ))}
          </div>

          <div className="flex gap-4 text-xs text-gray-400">
            <span>⏱ {formatDuration(trace.totalDuration)}</span>
            <span className="text-purple-400">💰 {formatCost(trace.totalCost)}</span>
            <span className="text-blue-400">📦 {trace.nodes.length} steps</span>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="flex-1 relative overflow-hidden">
        {viewMode === 'dag' ? (
          <DAGView trace={trace} onNodeSelect={setSelectedNode} />
        ) : (
          <TimelineView trace={trace} onNodeSelect={setSelectedNode} />
        )}

        <ExplainPanel node={selectedNode} onClose={() => setSelectedNode(null)} />
      </div>
    </div>
  );
}
