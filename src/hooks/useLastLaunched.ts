import { useState, useCallback } from 'react';

const storageKey = (id: string) => `fitness-launcher:last-launched:${id}`;

export function useLastLaunched(id: string) {
  const [lastLaunched, setLastLaunched] = useState<Date | null>(() => {
    const stored = localStorage.getItem(storageKey(id));
    return stored ? new Date(stored) : null;
  });

  const recordLaunch = useCallback(() => {
    const now = new Date();
    localStorage.setItem(storageKey(id), now.toISOString());
    setLastLaunched(now);
  }, [id]);

  return { lastLaunched, recordLaunch };
}
