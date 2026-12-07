import { useMemo } from 'react';
import type { Project } from '../data/projects';
import { projectService, savedProjects } from '../services/projectService';
import { ALWAYS_ON_HOME, HOME_ORDER } from '../config/site';
import { useSiteData } from './useSiteData';

const homeRank = (project: Project) => {
  const rank = HOME_ORDER.indexOf(project.name);
  return rank === -1 ? HOME_ORDER.length : rank;
};

/** Projects for the home page */
export const useFeaturedRepos = () => {
  const { items, loading, error } = useSiteData(projectService.fetchProjects, savedProjects);
  const featuredRepos = useMemo(
    () =>
      items
        .filter((project) => project.featured || ALWAYS_ON_HOME.includes(project.name))
        .sort((a, b) => homeRank(a) - homeRank(b)),
    [items]
  );
  return { featuredRepos, loading, error };
};
