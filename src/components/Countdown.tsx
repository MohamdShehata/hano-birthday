import { AnimatePresence, motion } from 'framer-motion';
import type { CountdownParts } from '../lib/time';

const pad = (n: number) => String(n).padStart(2, '0');

export function Countdown({ parts }: { parts: CountdownParts }) {
  const units: [string, number][] = [
    ['Days', parts.days],
    ['Hours', parts.hours],
    ['Minutes', parts.minutes],
    ['Seconds', parts.seconds],
  ];

  return (
    <div className="grid w-full max-w-2xl grid-cols-4 gap-2.5 sm:gap-5" role="timer" aria-live="off">
      {units.map(([label, value]) => (
        <div key={label} className="glass relative overflow-hidden rounded-2xl px-1 py-4 text-center sm:rounded-3xl sm:py-6">
          <div className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/50 to-transparent" />
          <div className="relative h-10 overflow-hidden font-display text-[2.1rem] font-semibold leading-10 text-blush-700 sm:h-16 sm:text-6xl sm:leading-[4rem]">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span
                key={value}
                className="block tabular-nums"
                initial={{ y: '90%', opacity: 0, filter: 'blur(4px)' }}
                animate={{ y: '0%', opacity: 1, filter: 'blur(0px)' }}
                exit={{ y: '-90%', opacity: 0, filter: 'blur(4px)' }}
                transition={{ duration: 0.45, ease: 'easeOut' }}
              >
                {pad(value)}
              </motion.span>
            </AnimatePresence>
          </div>
          <div className="mt-1.5 text-[9px] uppercase tracking-[0.22em] text-blush-500 sm:mt-2 sm:text-xs sm:tracking-[0.3em]">
            {label}
          </div>
        </div>
      ))}
    </div>
  );
}
