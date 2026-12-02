import { motion } from 'framer-motion';
import { useId } from 'react';
import { HEART_PATH } from './HeartShape';

/** A softly glowing heart with a heartbeat and orbiting sparkles. */
export function GlowingHeart({ className = '' }: { className?: string }) {
  const uid = useId().replace(/:/g, '');

  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      <motion.div
        className="absolute inset-0 rounded-full bg-blush-300/60 blur-2xl"
        animate={{ scale: [0.85, 1.15, 0.85], opacity: [0.5, 0.9, 0.5] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute inset-[-12%]"
        animate={{ rotate: 360 }}
        transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
      >
        {[0, 72, 144, 216, 288].map((deg) => (
          <span key={deg} className="absolute inset-0" style={{ transform: `rotate(${deg}deg)` }}>
            <span
              className="twinkle absolute left-1/2 top-0 -ml-1 block h-2 w-2 rounded-full bg-champagne-300 shadow-[0_0_8px_2px_rgba(245,214,168,0.8)]"
              style={{ animationDelay: `${deg / 100}s` }}
            />
          </span>
        ))}
      </motion.div>
      <motion.svg
        viewBox="0 0 24 24"
        className="relative h-full w-full drop-shadow-[0_12px_24px_rgba(217,95,132,0.45)]"
        animate={{ scale: [1, 1.08, 1, 1.12, 1] }}
        transition={{ duration: 1.6, repeat: Infinity, times: [0, 0.15, 0.3, 0.45, 1], ease: 'easeInOut' }}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={`${uid}-g`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#ffd1de" />
            <stop offset="0.5" stopColor="#f48fb1" />
            <stop offset="1" stopColor="#d95f84" />
          </linearGradient>
        </defs>
        <path d={HEART_PATH} fill={`url(#${uid}-g)`} />
        <path d="M6.2 7.2c-1.3.4-2 1.7-1.8 3" stroke="#fff" strokeOpacity="0.75" strokeWidth="0.9" strokeLinecap="round" fill="none" />
      </motion.svg>
    </div>
  );
}
