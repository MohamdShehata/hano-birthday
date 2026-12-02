import { useEffect, useState } from 'react';
import { getNow } from '../lib/time';

/** Current time (ms), refreshed every second. */
export function useNow(intervalMs = 1000): number {
  const [now, setNow] = useState(getNow);

  useEffect(() => {
    const id = window.setInterval(() => setNow(getNow()), intervalMs);
    return () => window.clearInterval(id);
  }, [intervalMs]);

  return now;
}
