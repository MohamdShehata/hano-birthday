import { motion } from 'framer-motion';
import { Bow } from './Bow';

export function WelcomeScreen({ onEnter }: { onEnter: () => void }) {
  return (
    <motion.div
      key="welcome"
      className="fixed inset-0 z-40 flex items-center justify-center px-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.06, filter: 'blur(10px)' }}
      transition={{ duration: 0.9, ease: 'easeInOut' }}
    >
      <div className="relative text-center">
        <motion.div
          className="absolute left-1/2 top-1/2 -z-10 h-[34rem] w-[34rem] max-w-[120vw] rounded-full bg-blush-200/50 blur-3xl"
          style={{ x: '-50%', y: '-50%' }}
          animate={{ scale: [1, 1.08, 1], opacity: [0.7, 1, 0.7] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        />

        <motion.div
          initial={{ scale: 0.4, opacity: 0, rotate: -20 }}
          animate={{ scale: 1, opacity: 1, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 120, damping: 12, delay: 0.2 }}
        >
          <Bow className="mx-auto w-28 drop-shadow-[0_10px_20px_rgba(217,95,132,0.35)] sm:w-36" />
        </motion.div>

        <motion.p
          className="mt-8 text-[11px] uppercase tracking-[0.45em] text-blush-500 sm:text-xs"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
        >
          For Hano, and only Hano
        </motion.p>

        <motion.h1
          className="mt-5 font-script text-5xl leading-[1.15] text-blush-700 sm:text-7xl"
          initial={{ opacity: 0, clipPath: 'inset(-20% 100% -20% -10%)' }}
          animate={{ opacity: 1, clipPath: 'inset(-20% -10% -20% -10%)' }}
          transition={{ delay: 1.1, duration: 2.2, ease: [0.4, 0, 0.2, 1] }}
        >
          A little something
          <br />
          from your Shehata...
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 3.1, duration: 0.8 }}
          className="mt-12"
        >
          <motion.button
            type="button"
            className="btn-romance"
            onClick={onEnter}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.96 }}
          >
            Open it, my love 🎀
          </motion.button>
        </motion.div>
      </div>
    </motion.div>
  );
}
