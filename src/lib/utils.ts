import { NodeType, NodeStatus } from './types';

export const nodeColors: Record<NodeType, string> = {
  llm: '#8B5CF6',
  tool: '#3B82F6',
  decision: '#F59E0B',
  transform: '#10B981',
  output: '#6B7280',
  input: '#EC4899',
};

export const statusColors: Record<NodeStatus, string> = {
  pending: '#4B5563',
  running: '#F59E0B',
  success: '#10B981',
  error: '#EF4444',
};

export const nodeIcons: Record<NodeType, string> = {
  llm: '🧠',
  tool: '🔧',
  decision: '🔀',
  transform: '⚙️',
  output: '📊',
  input: '📥',
};

export function formatDuration(ms: number): string {
  if (ms < 1000) return `${ms}ms`;
  if (ms < 60000) return `${(ms / 1000).toFixed(1)}s`;
  return `${(ms / 60000).toFixed(1)}m`;
}

export function formatCost(cost: number): string {
  if (cost === 0) return 'Free';
  return `$${cost.toFixed(3)}`;
}
