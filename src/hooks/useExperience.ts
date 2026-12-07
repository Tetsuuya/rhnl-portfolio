import { experienceService, savedExperience } from '../services/experienceService';
import { useSiteData } from './useSiteData';

export const useExperience = () => {
  const { items, loading, error } = useSiteData(experienceService.fetchExperience, savedExperience);
  return { experienceItems: items, loading, error };
};
