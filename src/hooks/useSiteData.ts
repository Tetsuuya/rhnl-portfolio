import { useState, useEffect } from 'react';

/**
 * Starts with the data saved when the site was built, then swaps in the latest from the database.
 * Define `load` and `saved` outside the component so they don't change between renders.
 */
export const useSiteData = <T>(load: () => Promise<T[]>, saved: T[] | null) => {
  const [items, setItems] = useState<T[]>(saved ?? []);
  const [loading, setLoading] = useState<boolean>(!saved);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;

    load()
      .then((latest) => {
        if (isMounted) setItems(latest);
      })
      .catch((err: unknown) => {
        // With saved data on the page, a failed refresh isn't worth an error message
        if (isMounted && !saved) setError(err instanceof Error ? err.message : 'Something went wrong while loading.');
      })
      .finally(() => {
        if (isMounted) setLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, [load, saved]);

  return { items, loading, error };
};
