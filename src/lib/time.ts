/**
 * All dates are evaluated in Egypt time (UTC+2). Egypt does not observe
 * daylight saving in December, so a fixed offset is exact for this window,
 * no matter which timezone her phone happens to be set to.
 */
const EGYPT_OFFSET_MS = 2 * 60 * 60 * 1000;

/** December 7, 2026 at 00:00 in Egypt. */
export const BIRTHDAY_MS = Date.UTC(2026, 11, 6, 22, 0, 0);

const FIRST_KEY = 20261201;
const LAST_KEY = 20261207;

/**
 * Development-only time travel for previewing future days, e.g.
 *   http://localhost:5173/?now=2026-12-07T09:00
 * It is compiled out of the production build, so the deployed site
 * can never be tricked into unlocking letters early.
 */
const devOffset = (() => {
  if (!import.meta.env.DEV || typeof window === 'undefined') return 0;
  const raw = new URLSearchParams(window.location.search).get('now');
  if (!raw) return 0;
  const withTime = raw.includes('T') ? raw : `${raw}T00:00:00`;
  const t = Date.parse(`${withTime}+02:00`);
  return Number.isNaN(t) ? 0 : t - Date.now();
})();

export const getNow = (): number => Date.now() + devOffset;

/** e.g. 20261203 for December 3rd (Egypt time). */
function egyptDayKey(ms: number): number {
  const d = new Date(ms + EGYPT_OFFSET_MS);
  return d.getUTCFullYear() * 10000 + (d.getUTCMonth() + 1) * 100 + d.getUTCDate();
}

export const isUnlocked = (day: number, ms: number): boolean => egyptDayKey(ms) >= 20261200 + day;

export function currentLetterDay(ms: number): number | null {
  const key = egyptDayKey(ms);
  return key >= FIRST_KEY && key <= LAST_KEY ? key - 20261200 : null;
}

export const isBeforeLetters = (ms: number): boolean => egyptDayKey(ms) < FIRST_KEY;

export const isBirthdayOrLater = (ms: number): boolean => egyptDayKey(ms) >= LAST_KEY;

export interface CountdownParts {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  done: boolean;
}

export function getCountdown(ms: number): CountdownParts {
  const diff = Math.max(0, BIRTHDAY_MS - ms);
  const total = Math.floor(diff / 1000);
  return {
    days: Math.floor(total / 86400),
    hours: Math.floor((total % 86400) / 3600),
    minutes: Math.floor((total % 3600) / 60),
    seconds: total % 60,
    done: diff === 0,
  };
}
