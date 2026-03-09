'use client';

import { useCallback, useEffect, useState, useMemo } from 'react';
import {
  ReactFlow,
  Background,
  Controls,
  type Node,
  type Edge,
  useNodesState,
  useEdgesState,
  BackgroundVariant,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import AgentNode from './AgentNode';
import { Trace, TraceNode } from '@/lib/types';
import { nodeColors } from '@/lib/utils';

interface DAGViewProps {
  trace: Trace;
  onNodeSelect: (node: TraceNode) => void;
}

const nodeTypes = { agent: AgentNode };

export default function DAGView({ trace, onNodeSelect }: DAGViewProps) {
  const [step, setStep] = useState(-1);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);

  const positions = useMemo(() => {
    const levels: Record<string, number> = {};
    const visited = new Set<string>();
    const queue = trace.nodes.filter(n => !trace.edges.some(e => e.target === n.id));
    queue.forEach(n => { levels[n.id] = 0; });

    while (queue.length > 0) {
      const current = queue.shift()!;
      if (visited.has(current.id)) continue;
      visited.add(current.id);
      const children = trace.edges.filter(e => e.source === current.id);
      children.forEach(e => {
        const child = trace.nodes.find(n => n.id === e.target)!;
        levels[child.id] = Math.max(levels[child.id] || 0, (levels[current.id] || 0) + 1);
        queue.push(child);
      });
    }

    const levelCounts: Record<number, number> = {};
    const pos: Record<string, { x: number; y: number }> = {};
    trace.nodes.forEach(n => {
      const level = levels[n.id] || 0;
      const count = levelCounts[level] || 0;
      levelCounts[level] = count + 1;
      pos[n.id] = { x: count * 250, y: level * 150 };
    });

    // Center each level
    const maxWidth = Math.max(...Object.values(levelCounts)) * 250;
    Object.entries(levels).forEach(([id, level]) => {
      const count = levelCounts[level];
      const offset = (maxWidth - count * 250) / 2;
      pos[id].x += offset;
    });

    return pos;
  }, [trace]);

  const initialNodes: Node[] = trace.nodes.map((n, i) => ({
    id: n.id,
    type: 'agent',
    position: positions[n.id] || { x: 0, y: i * 150 },
    data: { ...n, animated: i <= step } as Record<string, unknown>,
  }));

  const initialEdges: Edge[] = trace.edges.map((e, i) => ({
    id: `e-${i}`,
    source: e.source,
    target: e.target,
    animated: true,
    style: { stroke: nodeColors[trace.nodes.find(n => n.id === e.source)?.type || 'tool'], strokeWidth: 2 },
  }));

  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, , onEdgesChange] = useEdgesState(initialEdges);

  useEffect(() => {
    setNodes(trace.nodes.map((n, i) => ({
      id: n.id,
      type: 'agent',
      position: positions[n.id] || { x: 0, y: i * 150 },
      data: {
        ...n,
        animated: true,
        status: i <= step ? n.status : step === -1 ? n.status : 'pending',
      } as Record<string, unknown>,
    })));
  }, [step, trace, positions, setNodes]);

  useEffect(() => {
    if (!playing) return;
    if (step >= trace.nodes.length - 1) { setPlaying(false); return; }
    const timer = setTimeout(() => setStep(s => s + 1), 800 / speed);
    return () => clearTimeout(timer);
  }, [playing, step, speed, trace.nodes.length]);

  const handleNodeClick = useCallback((_: React.MouseEvent, node: Node) => {
    const traceNode = trace.nodes.find(n => n.id === node.id);
    if (traceNode) onNodeSelect(traceNode);
  }, [trace, onNodeSelect]);

  return (
    <div className="h-full w-full relative">
      <div className="absolute top-4 left-4 z-10 flex items-center gap-3 px-4 py-2 rounded-xl" style={{ background: 'rgba(15,23,42,0.9)', backdropFilter: 'blur(12px)', border: '1px solid rgba(255,255,255,0.1)' }}>
        <button
          onClick={() => { if (step >= trace.nodes.length - 1) setStep(-1); setPlaying(!playing); }}
          className="text-white hover:text-blue-400 transition text-sm font-medium"
        >
          {playing ? '⏸ Pause' : '▶ Play'}
        </button>
        <button onClick={() => { setStep(-1); setPlaying(false); }} className="text-gray-400 hover:text-white transition text-sm">↻ Reset</button>
        <div className="flex items-center gap-2 text-xs text-gray-400">
          <span>Speed:</span>
          {[0.5, 1, 2, 4].map(s => (
            <button key={s} onClick={() => setSpeed(s)} className={`px-2 py-0.5 rounded ${speed === s ? 'bg-blue-600 text-white' : 'text-gray-400 hover:text-white'}`}>{s}x</button>
          ))}
        </div>
      </div>

      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onNodeClick={handleNodeClick}
        nodeTypes={nodeTypes}
        fitView
        proOptions={{ hideAttribution: true }}
        style={{ background: '#0F172A' }}
      >
        <Background color="#1E293B" variant={BackgroundVariant.Dots} gap={20} />
        <Controls className="!bg-slate-800 !border-slate-700 !text-white" />
      </ReactFlow>
    </div>
  );
}
