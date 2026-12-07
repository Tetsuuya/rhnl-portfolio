/* Database content saved by scripts/save-site-data.mjs when the site is built. */

import type { Experience } from './experience';

export interface SavedImage {
  src: string;
  srcSet: string;
}

interface SiteData {
  // Rows as they are in the database; each service converts its own
  projects: Record<string, unknown>[];
  techStack: Record<string, unknown>[];
  experience: Experience[];
  contributions: number | null;
  /** Small copies of project images, by the address saved in the database */
  images: Record<string, SavedImage>;
}

// A glob, unlike a normal import, is fine with the file not being there
const files = import.meta.glob<SiteData>('./siteData.generated.json', { eager: true, import: 'default' });

export const siteData: SiteData | null = Object.values(files)[0] ?? null;
