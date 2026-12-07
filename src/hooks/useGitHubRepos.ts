import { useMemo } from 'react';
import { projectService, savedProjects } from '../services/projectService';
import { useSiteData } from './useSiteData';

const time = (date?: string) => (date ? new Date(date).getTime() : 0);

/** All projects, newest first */
export const useGitHubRepos = () => {
  const { items, loading, error } = useSiteData(projectService.fetchProjects, savedProjects);
  const repos = useMemo(() => [...items].sort((a, b) => time(b.updated_at) - time(a.updated_at)), [items]);
  return { repos, loading, error };
};
