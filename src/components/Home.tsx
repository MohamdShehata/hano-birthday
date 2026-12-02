import { AnimatePresence, motion } from 'framer-motion';
import { BIRTHDAY_HOME_MESSAGE } from '../data/letters';
import { currentLetterDay, getCountdown, isBeforeLetters, isBirthdayOrLater } from '../lib/time';
import { Bow, MiniBow } from './Bow';
import { Cake } from './Cake';
import { Countdown } from './Countdown';
import { Fireworks } from './Fireworks';
import { GlowingHeart } from './GlowingHeart';
import { LetterCollection } from './LetterCollection';
import { Footer, Ornament } from './Ornament';

interface Props {
  now: number;
  opened: Set<number>;
  isUnlocked: (day: number) => boolean;
  onOpenToday: () => void;
  onOpenLetter: (day: number) => void;
}

const EASE = [0.4, 0, 0.2, 1] as const;

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { delay, duration: 0.9, ease: EASE },
});

function CountdownHero({ now }: { now: number }) {
  return (
    <motion.div
      key="countdown"
      className="flex w-full flex-col items-center"
      exit={{ opacity: 0, scale: 0.9, filter: 'blur(8px)', transition: { duration: 0.8 } }}
    >
      <motion.h1
        {...fadeUp(0.55)}
        className="mt-4 max-w-3xl font-script text-[2.9rem] leading-[1.15] text-blush-700 sm:text-7xl"
      >
        Something Special Is Coming,
        <br />
        Hano <MiniBow />
        ...
      </motion.h1>

      <motion.p
        {...fadeUp(0.75)}
        className="mt-6 max-w-xl font-display text-xl italic leading-relaxed text-blush-800/85 sm:text-2xl"
      >
        Every day brings me one day closer to celebrating the most beautiful person in my world.
      </motion.p>

      <motion.div {...fadeUp(0.95)} className="mt-12 flex w-full justify-center">
        <Countdown parts={getCountdown(now)} />
      </motion.div>

      <motion.div {...fadeUp(1.15)} className="mt-14">
        <GlowingHeart className="h-24 w-24 sm:h-28 sm:w-28" />
      </motion.div>
    </motion.div>
  );
}

function BirthdayHero() {
  return (
    <motion.div key="birthday" className="flex w-full flex-col items-center">
      <motion.h1
        className="mt-4 max-w-4xl font-script text-[3.4rem] leading-[1.1] sm:text-8xl"
        initial={{ opacity: 0, scale: 0.8, filter: 'blur(10px)' }}
        animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
        transition={{ delay: 0.4, duration: 1.4, ease: EASE }}
      >
        <span className="text-shimmer">Happy Birthday</span>
        <br />
        <span className="text-shimmer">Lovely Hano</span> <MiniBow />
      </motion.h1>

      <motion.div
        className="relative mt-10"
        initial={{ opacity: 0, scale: 0.4, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 90, damping: 12, delay: 1.2 }}
      >
        <div className="absolute inset-6 rounded-full bg-champagne-200/80 blur-3xl" />
        <Cake className="relative w-44 sm:w-56" />
      </motion.div>

      <div className="glass mt-12 w-full max-w-2xl rounded-[32px] px-6 py-10 sm:px-12">
        {BIRTHDAY_HOME_MESSAGE.map((line, i) => (
          <motion.p
            key={i}
            className="mt-4 font-display text-xl italic leading-relaxed text-blush-800 first:mt-0 sm:text-2xl"
            initial={{ opacity: 0, y: 14, filter: 'blur(6px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ delay: 2 + i * 1.6, duration: 1.2 }}
          >
            {line}
          </motion.p>
        ))}
        <motion.p
          className="mt-6 font-signature text-4xl text-blush-600 sm:text-5xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 + BIRTHDAY_HOME_MESSAGE.length * 1.6, duration: 1 }}
        >
          Shehata ❤️
        </motion.p>
      </div>
    </motion.div>
  );
}

export function Home({ now, opened, isUnlocked, onOpenToday, onOpenLetter }: Props) {
  const birthday = isBirthdayOrLater(now);
  const todayDay = currentLetterDay(now);
  const isBirthdayToday = todayDay === 7;
  const before = isBeforeLetters(now);
  const todayOpened = todayDay !== null && opened.has(todayDay);

  let hint = 'A new letter arrives every morning until your birthday';
  if (before) hint = 'Your first letter arrives on December 1st';
  else if (birthday) hint = opened.has(7) ? 'Read your birthday letter again anytime 💗' : 'Your birthday letter is waiting, my love';
  else if (todayDay !== null) {
    hint = todayOpened
      ? `You've opened today's letter. Read it again anytime 💗`
      : `Letter ${todayDay} of 7 is waiting for you`;
  }

  return (
    <>
    {/* Behind the content (z-5 < z-10) but above the floating petals. Runs all of December 7. */}
    {isBirthdayToday && <Fireworks />}
    <motion.main
      key="home"
      className="relative z-10 mx-auto flex min-h-screen max-w-5xl flex-col items-center px-5 pt-10 text-center sm:pt-14"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >

      <motion.div
        initial={{ scale: 0.3, opacity: 0, rotate: -25 }}
        animate={{ scale: 1, opacity: 1, rotate: 0 }}
        transition={{ type: 'spring', stiffness: 110, damping: 11, delay: 0.2 }}
      >
        <Bow className="w-24 drop-shadow-[0_10px_20px_rgba(217,95,132,0.4)] sm:w-32" />
      </motion.div>

      <motion.p {...fadeUp(0.4)} className="mt-6 text-[11px] uppercase tracking-[0.45em] text-champagne-500 sm:text-xs">
        December 7 · 2026
      </motion.p>

      <AnimatePresence mode="wait">
        {birthday ? <BirthdayHero key="birthday" /> : <CountdownHero key="countdown" now={now} />}
      </AnimatePresence>

      <motion.div {...fadeUp(1.35)} className="mt-12 flex flex-col items-center">
        <motion.button
          type="button"
          className="btn-romance"
          onClick={onOpenToday}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.96 }}
        >
          {birthday ? 'Open Your Birthday Letter 🎂' : "Open Today's Love Letter 💌"}
        </motion.button>
        <p className="mt-4 font-display text-base italic text-blush-600 sm:text-lg">{hint}</p>
      </motion.div>

      <Ornament className="mt-20" />

      <LetterCollection todayDay={todayDay} opened={opened} isUnlocked={isUnlocked} onOpen={onOpenLetter} />

      <Footer />
    </motion.main>
    </>
  );
}
