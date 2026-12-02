import { motion } from 'framer-motion';
import { useMemo, useState } from 'react';
import type { Letter } from '../data/letters';
import { Bow, MiniBow } from './Bow';

const WORD_DELAY = 0.028;
const START_DELAY = 0.9;

interface Props {
  letter: Letter;
  /** Write the message word by word (first reading). Otherwise it simply fades in. */
  animateText: boolean;
}

export function LetterPaper({ letter, animateText }: Props) {
  const [skipped, setSkipped] = useState(false);
  const writing = animateText && !skipped;

  const words = useMemo(() => letter.paragraphs.map((p) => p.split(' ')), [letter]);
  const totalWords = useMemo(() => words.reduce((sum, w) => sum + w.length, 0), [words]);
  const signatureDelay = writing ? START_DELAY + totalWords * WORD_DELAY + 0.3 : 0.9;

  let index = 0;

  return (
    <article
      className="paper relative rounded-[28px] px-6 pb-12 pt-14 shadow-letter sm:px-14 sm:pb-16 sm:pt-16"
      onClick={() => animateText && setSkipped(true)}
    >
      <div className="absolute -top-9 left-1/2 w-24 -translate-x-1/2 sm:w-28">
        <Bow className="w-full drop-shadow-[0_8px_14px_rgba(184,70,107,0.35)]" />
      </div>

      <header className="relative text-center">
        <p className="text-[11px] uppercase tracking-[0.4em] text-champagne-500 sm:text-xs">
          {letter.date} · {letter.theme}
        </p>
        <p className="mt-4 font-script text-3xl text-blush-600 sm:text-4xl">
          To my beautiful Hano <MiniBow />
        </p>
        <h2 className="mt-3 font-display text-3xl font-semibold leading-tight text-blush-800 sm:text-[2.6rem]">
          {letter.title}
        </h2>
        <div className="mx-auto mt-6 h-px w-32 bg-gradient-to-r from-transparent via-champagne-400 to-transparent" />
      </header>

      <div className="relative mt-8 space-y-5 font-display text-[1.2rem] leading-[1.75] text-[#5c2c3d] sm:text-[1.35rem]">
        {writing
          ? words.map((paragraph, pi) => (
              <p key={pi}>
                {paragraph.map((word, wi) => {
                  const delay = START_DELAY + index++ * WORD_DELAY;
                  return (
                    <span key={wi}>
                      <motion.span
                        className="inline-block"
                        initial={{ opacity: 0, y: 6, filter: 'blur(4px)' }}
                        animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                        transition={{ delay, duration: 0.5, ease: 'easeOut' }}
                      >
                        {word}
                      </motion.span>{' '}
                    </span>
                  );
                })}
              </p>
            ))
          : letter.paragraphs.map((p, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 + i * 0.08, duration: 0.6 }}
              >
                {p}
              </motion.p>
            ))}
      </div>

      <motion.footer
        className="relative mt-10 text-right"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: signatureDelay, duration: 0.6 }}
      >
        <p className="font-display text-xl italic text-blush-700 sm:text-2xl">Forever yours,</p>
        <motion.p
          className="mt-1 inline-block px-2 py-1 font-signature text-5xl text-blush-600 sm:text-6xl"
          initial={{ clipPath: 'inset(-30% 100% -30% -15%)' }}
          animate={{ clipPath: 'inset(-30% -15% -30% -15%)' }}
          transition={{ delay: signatureDelay + 0.3, duration: 1.6, ease: 'easeInOut' }}
        >
          Shehata ❤️
        </motion.p>
      </motion.footer>

      {writing && (
        <motion.p
          className="pointer-events-none absolute bottom-4 left-0 right-0 text-center text-[11px] uppercase tracking-[0.3em] text-blush-400"
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 0.8, 0] }}
          transition={{ delay: 2.5, duration: 3, repeat: 2 }}
        >
          tap the letter to read it all at once
        </motion.p>
      )}
    </article>
  );
}
