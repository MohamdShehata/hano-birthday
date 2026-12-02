import { useCallback, useState } from 'react';

const STORAGE_KEY = 'hano-love-letters:opened';

function readOpened(): number[] {
  try {
    const value: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]');
    return Array.isArray(value) ? value.filter((n): n is number => typeof n === 'number') : [];
  } catch {
    return [];
  }
}

export function useOpenedLetters() {
  const [opened, setOpened] = useState<Set<number>>(() => new Set(readOpened()));

  const markOpened = useCallback((day: number) => {
    setOpened((prev) => {
      if (prev.has(day)) return prev;
      const next = new Set(prev);
      next.add(day);
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify([...next]));
      } catch {
        /* storage unavailable (private mode) — keep in memory only */
      }
      return next;
    });
  }, []);

  return { opened, markOpened };
}
