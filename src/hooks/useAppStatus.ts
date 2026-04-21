import { useState, useEffect, useCallback } from 'react';

export type AppStatus = 'running' | 'offline' | 'checking';

const POLL_INTERVAL_MS = 10_000;

export function useAppStatus(port: number): AppStatus {
  const [status, setStatus] = useState<AppStatus>('checking');

  const check = useCallback(async () => {
    try {
      // mode: 'no-cors' lets us detect reachability without needing CORS headers
      await fetch(`http://localhost:${port}`, {
        method: 'GET',
        mode: 'no-cors',
        cache: 'no-store',
        signal: AbortSignal.timeout(4000),
      });
      setStatus('running');
    } catch {
      setStatus('offline');
    }
  }, [port]);

  useEffect(() => {
    check();
    const id = setInterval(check, POLL_INTERVAL_MS);
    return () => clearInterval(id);
  }, [check]);

  return status;
}
