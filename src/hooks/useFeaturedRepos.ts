import { useState, useEffect } from 'react';
import type { Project } from '../data/projects';
import { projectService } from '../services/projectService';
import { ALWAYS_ON_HOME, HOME_ORDER } from '../config/site';

const homeRank = (project: Project) => {
  const rank = HOME_ORDER.indexOf(project.name);
  return rank === -1 ? HOME_ORDER.length : rank;
};

interface UseFeaturedReposReturn {
  featuredRepos: Project[];
  loading: boolean;
  error: string | null;
}

export const useFeaturedRepos = (): UseFeaturedReposReturn => {
  const [featuredRepos, setFeaturedRepos] = useState<Project[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;
    const loadFeaturedProjects = async () => {
      try {
        setLoading(true);
        const data = await projectService.fetchProjects();
        if (isMounted) {
          const featured = data
            .filter((project) => project.featured || ALWAYS_ON_HOME.includes(project.name))
            .sort((a, b) => homeRank(a) - homeRank(b));
          setFeaturedRepos(featured);
          setError(null);
        }
      } catch (err: any) {
        if (isMounted) {
          setError(err.message || 'Failed to load featured projects');
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    loadFeaturedProjects();

    return () => {
      isMounted = false;
    };
  }, []);

  return { featuredRepos, loading, error };
};


