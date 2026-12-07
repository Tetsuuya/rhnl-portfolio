import { techStackService, savedTechStack } from '../services/techStackService';
import { useSiteData } from './useSiteData';

export const useTechStack = () => {
  const { items, loading, error } = useSiteData(techStackService.fetchTechStack, savedTechStack);
  return { techItems: items, loading, error };
};
