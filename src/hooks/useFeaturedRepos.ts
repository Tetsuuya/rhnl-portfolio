import { useMemo } from 'react';
import type { Project } from '../data/projects';
import { projectService, savedProjects } from '../services/projectService';
import { ALWAYS_ON_HOME, HOME_ORDER, HOME_PROJECTS } from '../config/site';
import { useSiteData } from './useSiteData';

const isFeatured = (project: Project) => project.featured || ALWAYS_ON_HOME.includes(project.name);

const homeRank = (project: Project) => {
  const rank = HOME_ORDER.indexOf(project.name);
  return rank === -1 ? HOME_ORDER.length : rank;
};

/** Projects for the home page */
export const useFeaturedRepos = () => {
  const { items, loading, error } = useSiteData(projectService.fetchProjects, savedProjects);
  const featuredRepos = useMemo(
    () =>
      // Items arrive newest first, and sorting keeps that order between equals
      [...items]
        .sort((a, b) => Number(isFeatured(b)) - Number(isFeatured(a)) || homeRank(a) - homeRank(b))
        .slice(0, HOME_PROJECTS),
    [items]
  );
  return { featuredRepos, loading, error };
};
