import { motion, useAnimationControls } from 'framer-motion';
import { Heart, Lock, Sparkles } from 'lucide-react';
import { LETTERS, type Letter } from '../data/letters';

interface Props {
  todayDay: number | null;
  opened: Set<number>;
  isUnlocked: (day: number) => boolean;
  onOpen: (day: number) => void;
}

function MiniEnvelope({ locked, opened, special }: { locked: boolean; opened: boolean; special: boolean }) {
  return (
    <svg viewBox="0 0 80 56" className="h-12 w-[4.3rem] drop-shadow-[0_6px_10px_rgba(217,95,132,0.25)]" aria-hidden="true">
      <rect x="2" y="4" width="76" height="50" rx="6" fill={locked ? '#f4dbe2' : special ? '#f6b8c9' : '#f9c6d4'} />
      <path d="M2 52 L33 28 Q40 23 47 28 L78 52" fill="none" stroke="#fff" strokeOpacity="0.7" strokeWidth="1.4" />
      <path d="M4 6 L36 31 Q40 34 44 31 L76 6" fill={locked ? '#ecc9d3' : '#f3a8be'} stroke="#fff" strokeOpacity="0.5" strokeWidth="1" />
      <circle cx="40" cy="31" r="7.5" fill={locked ? '#dcb4c0' : opened ? '#dcbf98' : '#e46f95'} />
      {locked ? (
        <g>
          <path d="M37.6 30 v-2 a2.4 2.4 0 0 1 4.8 0 V30" fill="none" stroke="#fff" strokeWidth="1.4" />
          <rect x="36" y="30" width="8" height="6" rx="1.2" fill="#fff" />
        </g>
      ) : (
        <path d="M40 35.5s-3.6-2.2-4.6-4.5c-.7-1.7.3-3.4 2-3.4 1 0 1.7.5 2.1 1.2h1c.4-.7 1.1-1.2 2.1-1.2 1.7 0 2.7 1.7 2 3.4-1 2.3-4.6 4.5-4.6 4.5z" fill="#fff" />
      )}
    </svg>
  );
}

function LetterCard({
  letter,
  isToday,
  unlocked,
  opened,
  onOpen,
}: {
  letter: Letter;
  isToday: boolean;
  unlocked: boolean;
  opened: boolean;
  onOpen: (day: number) => void;
}) {
  const controls = useAnimationControls();
  const special = letter.day === 7;

  const handleClick = () => {
    if (!unlocked) {
      void controls.start({ x: [0, -7, 7, -5, 5, -2, 0], transition: { duration: 0.5 } });
    }
    onOpen(letter.day);
  };

  return (
    <motion.button
      type="button"
      onClick={handleClick}
      animate={controls}
      whileHover={unlocked ? { y: -6 } : undefined}
      whileTap={{ scale: 0.97 }}
      className={`glass group relative flex w-[calc(50%-0.5rem)] flex-col items-center rounded-3xl px-3 pb-5 pt-6 text-center transition-shadow sm:w-[calc(33.333%-1rem)] lg:w-[calc(25%-1.125rem)] ${
        isToday ? 'today-glow' : ''
      } ${unlocked ? 'cursor-pointer' : 'cursor-not-allowed'}`}
      aria-label={unlocked ? `Open letter for ${letter.date}` : `Locked until ${letter.date}`}
    >
      {isToday && (
        <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-blush-400 to-blush-600 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.2em] text-white shadow-md">
          Today
        </span>
      )}

      <span className="absolute right-3 top-3">
        {!unlocked ? (
          <Lock className="h-4 w-4 text-blush-300" />
        ) : opened ? (
          <Heart className="h-4 w-4 fill-blush-500 text-blush-500" />
        ) : (
          <Sparkles className="h-4 w-4 animate-pulse text-champagne-500" />
        )}
      </span>

      <MiniEnvelope locked={!unlocked} opened={opened} special={special} />

      <p className="mt-3 text-[10px] uppercase tracking-[0.3em] text-blush-500 sm:text-[11px]">
        Dec {letter.day} {special && '· 🎂'}
      </p>

      {unlocked ? (
        <>
          <p className="mt-1.5 font-script text-[1.6rem] leading-tight text-blush-700 sm:text-3xl">{letter.theme}</p>
          <p className="mt-2 text-[11px] text-blush-500">{opened ? 'Read it again 💗' : 'Open me 💌'}</p>
        </>
      ) : (
        <>
          <p className="mt-2 font-display text-[0.95rem] italic leading-snug text-blush-700/80 sm:text-base">
            A little surprise is waiting for you...
          </p>
          <p className="mt-2 text-[11px] text-blush-400">Opens December {letter.day}</p>
        </>
      )}
    </motion.button>
  );
}

export function LetterCollection({ todayDay, opened, isUnlocked, onOpen }: Props) {
  return (
    <section className="relative z-10 mt-24 w-full" aria-labelledby="letters-heading">
      <div className="text-center">
        <h2 id="letters-heading" className="font-script text-5xl text-blush-700 sm:text-6xl">
          Your Love Letters
        </h2>
        <p className="mx-auto mt-3 max-w-md font-display text-lg italic text-blush-800/80 sm:text-xl">
          Seven letters, one for every morning until your birthday.
        </p>
      </div>

      <div className="mt-12 flex flex-wrap justify-center gap-4 sm:gap-6">
        {LETTERS.map((letter) => (
          <LetterCard
            key={letter.day}
            letter={letter}
            isToday={letter.day === todayDay}
            unlocked={isUnlocked(letter.day)}
            opened={opened.has(letter.day)}
            onOpen={onOpen}
          />
        ))}
      </div>
    </section>
  );
}
