export type NodeStatus = 'pending' | 'running' | 'success' | 'error';
export type NodeType = 'llm' | 'tool' | 'decision' | 'transform' | 'output' | 'input';

export interface TraceNode {
  id: string;
  label: string;
  type: NodeType;
  status: NodeStatus;
  duration: number; // ms
  cost: number; // USD
  tokens?: number;
  description: string;
  input?: string;
  output?: string;
  parentId?: string;
}

export interface TraceEdge {
  source: string;
  target: string;
  label?: string;
}

export interface Trace {
  id: string;
  name: string;
  description: string;
  nodes: TraceNode[];
  edges: TraceEdge[];
  totalDuration: number;
  totalCost: number;
}
