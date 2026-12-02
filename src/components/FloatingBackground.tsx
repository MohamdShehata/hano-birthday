import { memo, useMemo, type CSSProperties } from 'react';
import { HeartShape } from './HeartShape';

const HEART_COLORS = ['#f7a1bd', '#fbbccf', '#ec7a9c', '#f9c9d6', '#e8b48a'];
const PETAL_COLORS = ['#ffd3df', '#fbc2d2', '#ffe1e9', '#f7b3c6'];

const rand = (min: number, max: number) => min + Math.random() * (max - min);

interface Props {
  density?: number;
}

/** Floating hearts, rose petals and twinkling sparkles. Pure CSS animation for smoothness. */
function FloatingBackgroundImpl({ density = 1 }: Props) {
  const { hearts, petals, sparkles } = useMemo(() => {
    const small = typeof window !== 'undefined' && window.innerWidth < 640;
    const scale = (small ? 0.6 : 1) * density;
    return {
      hearts: Array.from({ length: Math.round(12 * scale) }, () => ({
        left: rand(0, 100),
        size: rand(10, 26),
        duration: rand(16, 30),
        delay: rand(0, 30),
        opacity: rand(0.35, 0.75),
        rotate: rand(-60, 60),
        color: HEART_COLORS[Math.floor(Math.random() * HEART_COLORS.length)],
      })),
      petals: Array.from({ length: Math.round(12 * scale) }, () => ({
        left: rand(0, 100),
        size: rand(10, 18),
        duration: rand(18, 32),
        delay: rand(0, 32),
        opacity: rand(0.45, 0.85),
        rotate: rand(180, 540),
        color: PETAL_COLORS[Math.floor(Math.random() * PETAL_COLORS.length)],
      })),
      sparkles: Array.from({ length: Math.round(22 * scale) }, () => ({
        left: rand(0, 100),
        top: rand(0, 100),
        size: rand(6, 14),
        duration: rand(2.2, 4.5),
        delay: rand(0, 4),
      })),
    };
  }, [density]);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      {hearts.map((h, i) => (
        <span
          key={`h${i}`}
          className="float-item"
          style={
            {
              left: `${h.left}%`,
              animationDuration: `${h.duration}s`,
              animationDelay: `-${h.delay}s`,
              '--o': h.opacity,
              '--r': `${h.rotate}deg`,
            } as CSSProperties
          }
        >
          <HeartShape style={{ width: h.size, height: h.size, color: h.color, display: 'block' }} />
        </span>
      ))}
      {petals.map((p, i) => (
        <span
          key={`p${i}`}
          className="float-item"
          style={
            {
              left: `${p.left}%`,
              animationDuration: `${p.duration}s`,
              animationDelay: `-${p.delay}s`,
              '--o': p.opacity,
              '--r': `${p.rotate}deg`,
            } as CSSProperties
          }
        >
          <span
            style={{
              display: 'block',
              width: p.size,
              height: p.size * 0.75,
              borderRadius: '80% 0 80% 0',
              background: `linear-gradient(135deg, #fff 0%, ${p.color} 60%)`,
              boxShadow: '0 2px 6px rgba(217,95,132,0.15)',
            }}
          />
        </span>
      ))}
      {sparkles.map((s, i) => (
        <span
          key={`s${i}`}
          className="twinkle absolute"
          style={{
            left: `${s.left}%`,
            top: `${s.top}%`,
            animationDuration: `${s.duration}s`,
            animationDelay: `${s.delay}s`,
          }}
        >
          <svg viewBox="0 0 24 24" width={s.size} height={s.size}>
            <path d="M12 0 C13 8, 16 11, 24 12 C16 13, 13 16, 12 24 C11 16, 8 13, 0 12 C8 11, 11 8, 12 0 Z" fill="#f5d6a8" />
          </svg>
        </span>
      ))}
    </div>
  );
}

export const FloatingBackground = memo(FloatingBackgroundImpl);
