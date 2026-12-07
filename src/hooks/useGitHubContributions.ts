import { useState, useEffect } from 'react';
import { siteData } from '../data/siteData';

const GITHUB_USERNAME = 'Tetsuuya';

export interface ContributionDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

interface GitHubContributions {
  total: number | null;
  days: ContributionDay[];
}

/**
 * Fetches GitHub contributions for the last year.
 * `total` starts as the count saved when the site was built. Without one, it stays null until the
 * request succeeds, so callers can hide the tile.
 */
export const useGitHubContributions = (): GitHubContributions => {
  const [data, setData] = useState<GitHubContributions>({ total: siteData?.contributions ?? null, days: [] });

  useEffect(() => {
    let isMounted = true;

    fetch(`https://github-contributions-api.jogruber.de/v4/${GITHUB_USERNAME}?y=last`)
      .then((res) => (res.ok ? res.json() : Promise.reject(res.statusText)))
      .then((json) => {
        if (isMounted && typeof json?.total?.lastYear === 'number') {
          setData({ total: json.total.lastYear, days: json.contributions ?? [] });
        }
      })
      .catch(() => {});

    return () => {
      isMounted = false;
    };
  }, []);

  return data;
};
