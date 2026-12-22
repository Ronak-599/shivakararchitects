import { apiUrl } from './config';
import type { Project } from '@/types';

export const fmtDate = (d?: string): string =>
  d
    ? new Date(d).toLocaleDateString('en-GB', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      })
    : '';

export const sectors = (projects: Project[]): string[] => [
  ...new Set(projects.map(p => p.sector)),
];

export const matches = (p: Project, q: string): boolean => {
  if (!q) return true;
  const hay = `${p.name} ${p.loc} ${p.sector} ${p.summary} ${p.client || ''}`.toLowerCase();
  return hay.includes(q);
};

export async function postJson<T = { ok: boolean }>(
  url: string,
  body: Record<string, unknown>,
): Promise<T> {
  const r = await fetch(apiUrl(url), {
    credentials: 'include',
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  }).catch(() => null);

  if (r?.ok) return (await r.json()) as T;
  const j = (await r?.json().catch(() => null)) as { error?: string } | null;
  throw new Error(j?.error || 'Could not send. Please try again later.');
}
