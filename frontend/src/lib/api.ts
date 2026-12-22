import type { NewsItem, Project } from '@/types';
import { apiUrl } from './config';

async function get<T>(path: string): Promise<T> {
  const r = await fetch(apiUrl(path));
  if (!r.ok) throw new Error(`Request failed: ${r.status}`);
  return (await r.json()) as T;
}

export const fetchProjects = () => get<Project[]>('/api/projects');
export const fetchProject = (id: string) => get<Project>(`/api/projects/${encodeURIComponent(id)}`);
export const fetchNews = () => get<NewsItem[]>('/api/news');
