import { AnimatePresence, motion, type Variants } from 'framer-motion';
import { ChevronLeft, ChevronRight, Lock, X } from 'lucide-react';
import { useEffect, useMemo, useRef } from 'react';
import { getLetter, LETTERS } from '../data/letters';
import { HeartShape } from './HeartShape';
import { LetterPaper } from './LetterPaper';

interface Props {
  day: number;
  direction: number;
  fresh: boolean;
  isUnlocked: (day: number) => boolean;
  onNavigate: (day: number) => void;
  onClose: () => void;
}

/** Page-turn between letters; a gentle rise when arriving from the envelope. */
const pageVariants: Variants = {
  enter: (dir: number) =>
    dir === 0
      ? { opacity: 0, y: 80, scale: 0.92, rotateY: 0 }
      : { opacity: 0, rotateY: dir > 0 ? 70 : -70, x: dir > 0 ? 80 : -80, scale: 0.96 },
  center: { opacity: 1, y: 0, x: 0, scale: 1, rotateY: 0 },
  exit: (dir: number) => ({ opacity: 0, rotateY: dir > 0 ? -70 : 70, x: dir > 0 ? -80 : 80, scale: 0.96 }),
};

function HeartsAround() {
  const hearts = useMemo(
    () =>
      Array.from({ length: 14 }, (_, i) => ({
        left: i % 2 ? 100 + Math.random() * 6 : -10 + Math.random() * 6,
        top: 5 + Math.random() * 85,
        size: 12 + Math.random() * 16,
        delay: Math.random() * 5,
        duration: 4 + Math.random() * 3,
        sparkle: i % 3 === 0,
      })),
    [],
  );

  return (
    <div className="pointer-events-none absolute inset-0 hidden md:block" aria-hidden="true">
      {hearts.map((h, i) => (
        <motion.span
          key={i}
          className={`absolute ${h.sparkle ? 'text-champagne-400' : 'text-blush-400'}`}
          style={{ left: `${h.left}%`, top: `${h.top}%` }}
          animate={{ y: [0, -50], opacity: [0, 0.9, 0], scale: [0.6, 1, 0.8] }}
          transition={{ duration: h.duration, delay: h.delay, repeat: Infinity, ease: 'easeOut' }}
        >
          {h.sparkle ? (
            <svg viewBox="0 0 24 24" width={h.size * 0.8} height={h.size * 0.8}>
              <path d="M12 0 C13 8, 16 11, 24 12 C16 13, 13 16, 12 24 C11 16, 8 13, 0 12 C8 11, 11 8, 12 0 Z" fill="currentColor" />
            </svg>
          ) : (
            <HeartShape style={{ width: h.size, height: h.size }} />
          )}
        </motion.span>
      ))}
    </div>
  );
}

export function LetterView({ day, direction, fresh, isUnlocked, onNavigate, onClose }: Props) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const letter = getLetter(day);
  const prev = day > 1 ? day - 1 : null;
  const next = day < LETTERS.length ? day + 1 : null;
  const nextLocked = next !== null && !isUnlocked(next);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
  }, [day]);

  return (
    <motion.div
      ref={scrollRef}
      className="fixed inset-0 z-50 overflow-y-auto overflow-x-hidden"
      style={{ background: 'linear-gradient(180deg, rgba(255,240,244,0.9), rgba(253,222,231,0.94))' }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="sticky top-0 z-20 flex items-center justify-between px-4 py-4 sm:px-6">
        <span className="glass rounded-full px-4 py-2 text-[11px] uppercase tracking-[0.3em] text-blush-600">
          Letter {day} of 7
        </span>
        <button type="button" onClick={onClose} className="btn-soft !p-2.5" aria-label="Close letter">
          <X className="h-5 w-5" />
        </button>
      </div>

      <div className="mx-auto flex min-h-[calc(100%-5rem)] max-w-3xl flex-col items-center px-4 pb-16 pt-10 sm:pt-14">
        <div className="relative w-full" style={{ perspective: 1800 }}>
          <HeartsAround />
          <AnimatePresence mode="wait" custom={direction} initial={true}>
            <motion.div
              key={day}
              custom={direction}
              variants={pageVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
              style={{ transformOrigin: direction >= 0 ? 'left center' : 'right center' }}
            >
              <LetterPaper letter={letter} animateText={fresh} />
            </motion.div>
          </AnimatePresence>
        </div>

        <nav className="mt-10 flex w-full items-center justify-between gap-3">
          <button type="button" className="btn-soft" disabled={prev === null} onClick={() => prev && onNavigate(prev)}>
            <ChevronLeft className="h-4 w-4" />
            <span className="hidden sm:inline">Previous letter</span>
          </button>

          <div className="flex items-center gap-2">
            {LETTERS.map((l) => {
              const unlocked = isUnlocked(l.day);
              return (
                <button
                  type="button"
                  key={l.day}
                  aria-label={unlocked ? `Letter ${l.day}` : `Letter ${l.day} is locked`}
                  onClick={() => l.day !== day && onNavigate(l.day)}
                  className={`h-2.5 rounded-full transition-all ${
                    l.day === day ? 'w-7 bg-blush-500' : unlocked ? 'w-2.5 bg-blush-300 hover:bg-blush-400' : 'w-2.5 bg-blush-200/70'
                  }`}
                />
              );
            })}
          </div>

          <button type="button" className="btn-soft" disabled={next === null} onClick={() => next && onNavigate(next)}>
            <span className="hidden sm:inline">{nextLocked ? 'Not yet…' : 'Next letter'}</span>
            {nextLocked ? <Lock className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
          </button>
        </nav>
      </div>
    </motion.div>
  );
}
