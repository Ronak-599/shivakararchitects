import { apiUrl } from '@/lib/config';
export const STATUSES = ['new', 'contacted', 'qualified', 'proposal', 'won', 'lost'] as const;
export type Status = (typeof STATUSES)[number];
export type Priority = 'low' | 'normal' | 'high';

export interface Lead {
  id: string;
  name: string;
  email: string;
  phone?: string;
  type?: string;
  message: string;
  source?: string;
  status: Status;
  priority: Priority;
  value?: number;
  followUp?: string;
  notes?: { text: string; at: string }[];
  mail?: { status?: string; error?: string; sentAt?: string };
  createdAt: string;
}

export interface Overview {
  total: number;
  byStatus: Record<Status, number>;
  last7: number;
  winRate: number;
  wonValue: number;
  pipelineValue: number;
  followUpsDue: number;
  mailFailed: number;
  byDay: { date: string; count: number }[];
  subscribers: number;
  storage: string;
  mail: { configured: boolean; to: string };
}

export async function api<T = unknown>(url: string, method = 'GET', body?: unknown): Promise<T> {
  const r = await fetch(apiUrl(`/api/admin${url}`), {
    method,
    credentials: 'include',
    headers: body ? { 'Content-Type': 'application/json' } : undefined,
    body: body ? JSON.stringify(body) : undefined,
  }).catch(() => null);
  if (r?.ok) return (await r.json()) as T;
  const j = (await r?.json().catch(() => null)) as { error?: string } | null;
  const err = new Error(j?.error || 'Request failed.') as Error & { status?: number };
  err.status = r?.status;
  throw err;
}
