import { createContext, useContext, type ReactNode } from 'react';
import useFetch, { type FetchState } from '@/lib/useFetch';
import { fetchProjects } from '@/lib/api';
import type { Project } from '@/types';

const Ctx = createContext<FetchState<Project[]>>({ data: null, loading: true, error: false });

export function ProjectsProvider({ children }: { children: ReactNode }) {
  const state = useFetch(fetchProjects);
  return <Ctx.Provider value={state}>{children}</Ctx.Provider>;
}

export const useProjects = () => useContext(Ctx);
