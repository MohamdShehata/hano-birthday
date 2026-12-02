import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, X } from 'lucide-react';
import { useRef, useState } from 'react';
import { getLetter, SURPRISE_MESSAGE } from '../data/letters';
import { Cake } from './Cake';
import { Confetti, type ConfettiHandle } from './Confetti';
import { FloatingBackground } from './FloatingBackground';
import { GlowingHeart } from './GlowingHeart';
import { LetterPaper } from './LetterPaper';
import { Footer } from './Ornament';

interface Props {
  fresh: boolean;
  onClose: () => void;
}

export function BirthdayCelebration({ fresh, onClose }: Props) {
  const confetti = useRef<ConfettiHandle>(null);
  const surpriseRef = useRef<HTMLDivElement>(null);
  const [surprise, setSurprise] = useState(false);
  const letter = getLetter(7);

  const revealSurprise = () => {
    setSurprise(true);
    confetti.current?.burst();
    window.setTimeout(() => surpriseRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 250);
  };

  return (
    <motion.div
      className="fixed inset-0 z-50 overflow-y-auto overflow-x-hidden"
      style={{
        background:
          'radial-gradient(1000px 700px at 50% 0%, #ffe4ec 0%, transparent 70%), radial-gradient(800px 600px at 100% 100%, #fde3cf 0%, transparent 60%), linear-gradient(180deg, #fff3f6, #fcd9e3)',
      }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
    >
      <FloatingBackground density={1.3} />
      <Confetti ref={confetti} />

      <button
        type="button"
        onClick={onClose}
        className="btn-soft fixed right-4 top-4 z-30 !p-2.5 sm:right-6 sm:top-6"
        aria-label="Close celebration"
      >
        <X className="h-5 w-5" />
      </button>

      <div className="relative z-20 mx-auto flex max-w-3xl flex-col items-center px-4 pt-16 text-center sm:pt-20">
        {/* Cake */}
        <motion.div
          className="relative"
          initial={{ scale: 0.3, opacity: 0, y: 40 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          transition={{ type: 'spring', stiffness: 90, damping: 12, delay: 0.3 }}
        >
          <div className="absolute inset-4 rounded-full bg-champagne-200/80 blur-3xl" />
          <Cake className="relative w-56 sm:w-72" />
        </motion.div>

        <motion.p
          className="mt-6 text-[11px] uppercase tracking-[0.45em] text-blush-500 sm:text-xs"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9 }}
        >
          December 7 · 2026
        </motion.p>

        <motion.h1
          className="mt-4 font-display text-[2.4rem] font-semibold uppercase leading-[1.05] tracking-[0.06em] sm:text-7xl"
          initial={{ opacity: 0, y: 30, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ delay: 1.1, duration: 1, ease: 'easeOut' }}
        >
          <span className="text-shimmer">Happy Birthday,</span>
          <br />
          <span className="text-shimmer">My Beautiful Hano!</span> <span aria-hidden="true">🎂</span>
        </motion.h1>

        <motion.p
          className="mt-6 max-w-xl font-script text-3xl text-blush-600 sm:text-4xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.8, duration: 1 }}
        >
          The world got a little brighter the day you were born.
        </motion.p>

        {/* Final letter */}
        <motion.div
          className="mt-20 w-full text-left"
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.3, duration: 1 }}
        >
          <LetterPaper letter={letter} animateText={fresh} />
        </motion.div>

        {/* One more surprise */}
        <div className="mt-16 flex w-full flex-col items-center">
          <AnimatePresence mode="wait">
            {!surprise ? (
              <motion.button
                key="btn"
                type="button"
                className="btn-romance !px-10 !py-5 !text-lg"
                onClick={revealSurprise}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ delay: 2.8, duration: 0.6 }}
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.95 }}
              >
                One More Surprise ❤️
              </motion.button>
            ) : (
              <motion.div
                key="surprise"
                ref={surpriseRef}
                className="glass relative w-full overflow-hidden rounded-[32px] px-6 py-14 sm:px-14"
                initial={{ opacity: 0, scale: 0.85, y: 30 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ type: 'spring', stiffness: 110, damping: 14 }}
              >
                <GlowingHeart className="mx-auto h-20 w-20" />
                <motion.p
                  className="mx-auto mt-8 max-w-2xl font-display text-2xl italic leading-relaxed text-blush-800 sm:text-[1.9rem]"
                  initial={{ opacity: 0, filter: 'blur(6px)' }}
                  animate={{ opacity: 1, filter: 'blur(0px)' }}
                  transition={{ delay: 0.5, duration: 1.6 }}
                >
                  “{SURPRISE_MESSAGE}”
                </motion.p>
                <motion.p
                  className="mt-8 font-signature text-5xl text-blush-600"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 2.2, duration: 0.8 }}
                >
                  Shehata ❤️
                </motion.p>
              </motion.div>
            )}
          </AnimatePresence>

          <button type="button" onClick={onClose} className="btn-soft mt-10">
            <ArrowLeft className="h-4 w-4" />
            Back to all my letters
          </button>
        </div>

        <Footer />
      </div>
    </motion.div>
  );
}
