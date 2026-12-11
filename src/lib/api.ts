import type { Approval, Stats } from '../types';

export const API_BASE = 'http://localhost:3002/api';

export interface Snapshot {
  pending: Approval[];
  resolved: Approval[];
  stats: Stats;
}

/** Lanza si el servidor local no responde: la UI cae entonces a los mocks. */
export async function fetchSnapshot(signal?: AbortSignal): Promise<Snapshot> {
  const [pending, resolved, stats] = await Promise.all([
    get<Approval[]>('/approvals/pending', signal),
    get<Approval[]>('/approvals/resolved', signal),
    get<Stats>('/stats', signal),
  ]);
  return { pending, resolved, stats };
}

async function get<T>(path: string, signal?: AbortSignal): Promise<T> {
  const response = await fetch(`${API_BASE}${path}`, { signal });
  if (!response.ok) throw new Error(`API ${path} → ${response.status}`);
  return (await response.json()) as T;
}

export async function decide(id: string, action: 'approve' | 'reject'): Promise<void> {
  const response = await fetch(`${API_BASE}/approvals/${encodeURIComponent(id)}/${action}`, {
    method: 'POST',
  });
  if (!response.ok) throw new Error(`API ${action} → ${response.status}`);
}
