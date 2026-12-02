import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { useEffect, useId, useRef, useState } from 'react';
import type { Letter } from '../data/letters';
import { Bow } from './Bow';
import { HeartShape } from './HeartShape';

type Phase = 'idle' | 'unseal' | 'open' | 'slide' | 'exit';

/** How long each phase lasts before moving to the next. */
const SEQUENCE: Partial<Record<Phase, [Phase, number]>> = {
  unseal: ['open', 700],
  open: ['slide', 1050],
  slide: ['exit', 1650],
};

const FLAP_EASE = [0.6, 0.02, 0.3, 1] as const;

interface Props {
  letter: Letter;
  onOpened: () => void;
  onClose: () => void;
}

export function EnvelopeScene({ letter, onOpened, onClose }: Props) {
  const [phase, setPhase] = useState<Phase>('idle');
  const onOpenedRef = useRef(onOpened);
  onOpenedRef.current = onOpened;
  const uid = useId().replace(/:/g, '');

  useEffect(() => {
    if (phase === 'exit') {
      const t = window.setTimeout(() => onOpenedRef.current(), 550);
      return () => window.clearTimeout(t);
    }
    const step = SEQUENCE[phase];
    if (!step) return;
    const t = window.setTimeout(() => setPhase(step[0]), step[1]);
    return () => window.clearTimeout(t);
  }, [phase]);

  const start = () => {
    if (phase === 'idle') setPhase('unseal');
  };

  const flapOpen = phase === 'open' || phase === 'slide' || phase === 'exit';
  const letterOut = phase === 'slide' || phase === 'exit';
  const isFinal = letter.day === 7;

  return (
    <motion.div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden px-4"
      style={{
        background:
          'radial-gradient(circle at 50% 45%, rgba(255,240,245,0.85), rgba(253,217,227,0.92) 55%, rgba(246,190,208,0.96))',
      }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.5 } }}
      transition={{ duration: 0.5 }}
    >
      <button
        type="button"
        onClick={onClose}
        className="btn-soft absolute right-4 top-4 z-50 !p-2.5 sm:right-6 sm:top-6"
        aria-label="Close"
      >
        <X className="h-5 w-5" />
      </button>

      {/* Heading */}
      <motion.div
        className="relative z-10 mb-10 text-center sm:mb-14"
        animate={phase === 'idle' || phase === 'unseal' ? { opacity: 1, y: 0 } : { opacity: 0, y: -24 }}
        transition={{ duration: 0.6 }}
      >
        <p className="text-[11px] uppercase tracking-[0.4em] text-blush-500 sm:text-xs">{letter.date}</p>
        <h2 className="mt-2 font-script text-4xl text-blush-700 sm:text-6xl">
          {isFinal ? 'Your birthday letter' : 'A letter for you'}
        </h2>
      </motion.div>

      {/* Envelope */}
      <motion.div
        className="relative"
        animate={
          phase === 'exit'
            ? { scale: 1.12, opacity: 0, y: 30 }
            : { scale: 1, opacity: 1, y: letterOut ? 70 : 0 }
        }
        initial={{ scale: 0.7, opacity: 0, y: 40 }}
        transition={{ duration: phase === 'exit' ? 0.55 : 0.9, ease: [0.4, 0, 0.2, 1] }}
      >
        {/* glow */}
        <motion.div
          className="absolute -inset-10 rounded-[40%] bg-blush-300/70 blur-3xl"
          animate={{ opacity: [0.55, 0.95, 0.55], scale: [0.95, 1.05, 0.95] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        />

        <div className={phase === 'idle' ? 'float-soft' : undefined}>
          <div
            role="button"
            tabIndex={0}
            aria-label="Open the envelope"
            onClick={start}
            onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && start()}
            className={`relative select-none outline-none ${phase === 'idle' ? 'cursor-pointer' : ''}`}
            style={{ width: 'min(84vw, 440px)', aspectRatio: '3 / 2' }}
          >
            {/* back of envelope */}
            <div
              className="absolute inset-0 rounded-[14px]"
              style={{
                background: 'linear-gradient(180deg, #f3a3bb 0%, #f7b6c9 100%)',
                boxShadow: '0 30px 60px -20px rgba(184,70,107,0.55), inset 0 0 40px rgba(184,70,107,0.18)',
              }}
            />

            {/* the letter inside */}
            <motion.div
              className="paper absolute left-[6%] right-[6%] top-[5%] h-[90%] overflow-hidden rounded-xl px-[7%] pt-[7%] shadow-md"
              style={{ zIndex: 10 }}
              initial={false}
              animate={{ y: letterOut ? '-58%' : '0%' }}
              transition={{ duration: 1.4, ease: [0.45, 0, 0.2, 1] }}
            >
              <p className="font-script text-xl text-blush-600 sm:text-3xl">To my beautiful Hano</p>
              <p className="mt-1 font-display text-base italic text-blush-800 sm:text-xl">{letter.title}</p>
              <div className="mt-3 space-y-2.5 sm:mt-4 sm:space-y-3.5">
                {[92, 100, 84, 96, 70].map((w, i) => (
                  <div key={i} className="h-[3px] rounded-full bg-blush-200/80" style={{ width: `${w}%` }} />
                ))}
              </div>
            </motion.div>

            {/* front pocket */}
            <div className="absolute inset-0 overflow-hidden rounded-[14px]" style={{ zIndex: 20 }}>
              <svg viewBox="0 0 300 200" preserveAspectRatio="none" className="h-full w-full">
                <defs>
                  <linearGradient id={`${uid}-side`} x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0" stopColor="#f6b0c4" />
                    <stop offset="1" stopColor="#fbc8d6" />
                  </linearGradient>
                  <linearGradient id={`${uid}-side2`} x1="1" y1="0" x2="0" y2="0">
                    <stop offset="0" stopColor="#f6b0c4" />
                    <stop offset="1" stopColor="#fbc8d6" />
                  </linearGradient>
                  <linearGradient id={`${uid}-bottom`} x1="0" y1="1" x2="0" y2="0">
                    <stop offset="0" stopColor="#f39fb8" />
                    <stop offset="1" stopColor="#fcd0dc" />
                  </linearGradient>
                </defs>
                <path d="M0 0 L150 110 L0 200 Z" fill={`url(#${uid}-side)`} />
                <path d="M300 0 L150 110 L300 200 Z" fill={`url(#${uid}-side2)`} />
                <path d="M0 200 L136 104 Q150 95 164 104 L300 200 Z" fill={`url(#${uid}-bottom)`} />
                <path
                  d="M0 200 L136 104 Q150 95 164 104 L300 200"
                  fill="none"
                  stroke="#fff"
                  strokeOpacity="0.55"
                  strokeWidth="1.2"
                  vectorEffect="non-scaling-stroke"
                />
                <path d="M0 0 L150 110 L300 0" fill="none" stroke="#d9789a" strokeOpacity="0.25" strokeWidth="1" vectorEffect="non-scaling-stroke" />
              </svg>
            </div>

            {/* top flap (3D) */}
            <div
              className="absolute inset-x-0 top-0 h-[60%]"
              style={{
                zIndex: letterOut ? 5 : 30,
                filter: 'drop-shadow(0 6px 8px rgba(184,70,107,0.28))',
              }}
            >
              <motion.div
                className="h-full w-full"
                style={{ transformOrigin: '50% 0%', transformPerspective: 900 }}
                initial={false}
                animate={{ rotateX: flapOpen ? 180 : 0 }}
                transition={{ duration: 1, ease: FLAP_EASE }}
              >
                <svg viewBox="0 0 300 120" preserveAspectRatio="none" className="h-full w-full">
                  <defs>
                    <linearGradient id={`${uid}-flap`} x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0" stopColor="#f7aec3" />
                      <stop offset="1" stopColor="#ec8eab" />
                    </linearGradient>
                  </defs>
                  <path d="M14 0 H286 Q300 0 292 8 L162 110 Q150 119 138 110 L8 8 Q0 0 14 0 Z" fill={`url(#${uid}-flap)`} />
                  {/* inside of the flap, revealed as it flips over */}
                  <motion.path
                    d="M14 0 H286 Q300 0 292 8 L162 110 Q150 119 138 110 L8 8 Q0 0 14 0 Z"
                    fill="#fde1e9"
                    initial={false}
                    animate={{ opacity: flapOpen ? 1 : 0 }}
                    transition={{ duration: 0.05, delay: flapOpen ? 0.45 : 0 }}
                  />
                </svg>
              </motion.div>
            </div>

            {/* bow seal */}
            <AnimatePresence>
              {phase === 'idle' && (
                <motion.div
                  key="seal"
                  className="absolute left-1/2 top-[56%] w-[30%]"
                  style={{ x: '-50%', y: '-50%', zIndex: 40 }}
                  initial={{ scale: 0, rotate: -30 }}
                  animate={{ scale: 1, rotate: 0 }}
                  exit={{
                    scale: [1, 1.3, 0],
                    rotate: [0, -12, 35],
                    opacity: [1, 1, 0],
                    transition: { duration: 0.6, ease: 'easeInOut' },
                  }}
                  whileHover={{ scale: 1.08, transition: { duration: 0.2 } }}
                  transition={{ type: 'spring', stiffness: 200, damping: 14, delay: 0.4 }}
                >
                  <Bow className="w-full drop-shadow-[0_6px_10px_rgba(184,70,107,0.45)]" />
                </motion.div>
              )}
            </AnimatePresence>

            {/* heart burst when the seal pops */}
            {phase === 'unseal' && (
              <div className="pointer-events-none absolute left-1/2 top-[56%]" style={{ zIndex: 45 }}>
                {Array.from({ length: 10 }, (_, i) => {
                  const angle = (i / 10) * Math.PI * 2;
                  return (
                    <motion.span
                      key={i}
                      className="absolute -ml-2 -mt-2 text-blush-500"
                      initial={{ x: 0, y: 0, scale: 0.3, opacity: 1 }}
                      animate={{ x: Math.cos(angle) * 110, y: Math.sin(angle) * 80, scale: 1, opacity: 0 }}
                      transition={{ duration: 0.9, ease: 'easeOut' }}
                    >
                      <HeartShape className="h-4 w-4" />
                    </motion.span>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </motion.div>

      <motion.p
        className="relative z-10 mt-14 font-display text-lg italic text-blush-700 sm:text-xl"
        animate={phase === 'idle' ? { opacity: [0.5, 1, 0.5] } : { opacity: 0 }}
        transition={phase === 'idle' ? { duration: 2.4, repeat: Infinity } : { duration: 0.3 }}
      >
        Tap the bow to open your letter 💌
      </motion.p>
    </motion.div>
  );
}
